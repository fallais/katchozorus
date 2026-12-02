import type { AccountSaves } from "@/application/save/accountSaves";
import { decodeSave, describeDecodeError, encodeSave } from "../save/saveCodec";
import { MAX_SAVE_BYTES, type ErrorResponse } from "./saveApiContract";

export interface SaveApiDependencies {
  accountIdOf(request: Request): Promise<string | null>;
  readonly saves: AccountSaves;
}

export interface SaveApi {
  GET(request: Request): Promise<Response>;
  PUT(request: Request): Promise<Response>;
}

const NO_STORE = { "Cache-Control": "no-store" } as const;

const json = (status: number, body: object): Response =>
  Response.json(body, { status, headers: NO_STORE });

const failure = (status: number, body: ErrorResponse): Response => json(status, body);

/** The body as text, or `null` once it exceeds `limit` bytes. */
async function readLimited(request: Request, limit: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > limit) return null;
  if (request.body === null) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

function parseJson(text: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(text) };
  } catch {
    return { ok: false };
  }
}

export function createSaveApi({ accountIdOf, saves }: SaveApiDependencies): SaveApi {
  return {
    async GET(request) {
      const accountId = await accountIdOf(request);
      if (accountId === null) return failure(401, { error: "signedOut" });
      const found = await saves.download(accountId);
      if (!found.ok) return failure(500, { error: "unreadable", detail: found.error.detail });
      return json(200, { save: found.value === null ? null : encodeSave(found.value) });
    },

    async PUT(request) {
      const accountId = await accountIdOf(request);
      if (accountId === null) return failure(401, { error: "signedOut" });
      const body = await readLimited(request, MAX_SAVE_BYTES);
      if (body === null) return failure(413, { error: "tooLarge" });
      const parsed = parseJson(body);
      if (!parsed.ok) return failure(400, { error: "malformed" });
      const decoded = decodeSave(parsed.value);
      if (!decoded.ok) {
        return failure(422, { error: "invalid", detail: describeDecodeError(decoded.error) });
      }
      const uploaded = await saves.upload(accountId, decoded.value);
      if (!uploaded.ok) {
        return failure(409, { error: "newerExists", savedAt: uploaded.error.savedAt });
      }
      return new Response(null, { status: 204, headers: NO_STORE });
    },
  };
}
