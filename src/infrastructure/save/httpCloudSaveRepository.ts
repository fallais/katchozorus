import type { CloudSaveError, CloudSaveRepository } from "@/application/ports/CloudSaveRepository";
import type { SaveData } from "@/domain/save/saveData";
import { err, ok, type Result } from "@/domain/shared/result";
import {
  downloadResponseSchema,
  errorResponseSchema,
  SAVE_API_PATH,
  type ErrorResponse,
} from "../http/saveApiContract";
import { decodeSave, describeDecodeError, encodeSave } from "./saveCodec";

export type Fetch = (input: string, init: RequestInit) => Promise<Response>;

/** Long enough for a slow mobile connection, short enough not to leave the player waiting. */
const TIMEOUT_MS = 10_000;

const describe = (error: unknown): string =>
  error instanceof Error ? error.message : String(error);

async function readJson(response: Response): Promise<Result<unknown, string>> {
  try {
    return ok(await response.json());
  } catch (error) {
    return err(describe(error));
  }
}

async function errorBody(response: Response): Promise<ErrorResponse | null> {
  const body = await readJson(response);
  if (!body.ok) return null;
  const parsed = errorResponseSchema.safeParse(body.value);
  return parsed.success ? parsed.data : null;
}

/** Server errors may clear up on retry; client errors mean the request itself is refused. */
function failureOf(status: number, body: ErrorResponse | null): CloudSaveError {
  if (status === 401) return { kind: "signedOut" };
  const detail = [`HTTP ${status}`, body?.error, body?.detail]
    .filter((part) => part !== undefined)
    .join(": ");
  return status >= 500 && body?.error !== "unreadable"
    ? { kind: "unreachable", detail }
    : { kind: "rejected", detail };
}

export function createHttpCloudSaveRepository(
  fetchFn: Fetch,
  endpoint: string = SAVE_API_PATH,
): CloudSaveRepository {
  const send = async (init: RequestInit): Promise<Result<Response, CloudSaveError>> => {
    try {
      const response = await fetchFn(endpoint, {
        ...init,
        credentials: "same-origin",
        cache: "no-store",
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      return ok(response);
    } catch (error) {
      return err({ kind: "unreachable", detail: describe(error) });
    }
  };

  return {
    async load() {
      const sent = await send({ method: "GET", headers: { Accept: "application/json" } });
      if (!sent.ok) return sent;
      const response = sent.value;
      if (!response.ok) return err(failureOf(response.status, await errorBody(response)));
      const body = await readJson(response);
      if (!body.ok) return err({ kind: "rejected", detail: body.error });
      const parsed = downloadResponseSchema.safeParse(body.value);
      if (!parsed.success) return err({ kind: "rejected", detail: "Unexpected response shape" });
      if (parsed.data.save === null) return ok(null);
      const decoded = decodeSave(parsed.data.save);
      return decoded.ok
        ? ok(decoded.value)
        : err({ kind: "rejected", detail: describeDecodeError(decoded.error) });
    },

    async save(data: SaveData) {
      const sent = await send({
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(encodeSave(data)),
      });
      if (!sent.ok) return sent;
      const response = sent.value;
      if (response.ok) return ok(undefined);
      const body = await errorBody(response);
      if (response.status === 409 && body?.savedAt !== undefined) {
        return err({ kind: "newerExists", savedAt: body.savedAt });
      }
      return err(failureOf(response.status, body));
    },
  };
}
