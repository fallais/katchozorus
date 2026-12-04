import { z } from "zod";

/** `demo` is the static build for GitHub Pages: no server behind it, so no online accounts. */
export const EDITIONS = ["full", "demo"] as const;
export type Edition = (typeof EDITIONS)[number];

const clientEnvSchema = z.object({
  NEXT_PUBLIC_EDITION: z
    .enum(EDITIONS)
    .optional()
    .transform((edition) => edition ?? "full"),
  /** Where the site is served from, such as `/repo` on GitHub Pages; empty at the domain root. */
  NEXT_PUBLIC_BASE_PATH: z
    .string()
    .regex(/^(\/[\w.-]+)*$/, "must be empty or start with / and not end with /")
    .optional()
    .transform((path) => path ?? ""),
});

export type ClientEnv = z.infer<typeof clientEnvSchema>;

/**
 * Next only inlines `process.env.NEXT_PUBLIC_*` when read by full name, so the caller passes the
 * variables in rather than this module reading `process.env` itself.
 */
export function readClientEnv(env: Readonly<Record<string, string | undefined>>): ClientEnv {
  const parsed = clientEnvSchema.safeParse(env);
  if (parsed.success) return parsed.data;
  const problems = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
  throw new Error(`Invalid client configuration:\n  ${problems.join("\n  ")}`);
}
