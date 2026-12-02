import { z } from "zod";

export const SAVE_API_PATH = "/api/save";

/** Above any real save by a wide margin; larger bodies are refused unread. */
export const MAX_SAVE_BYTES = 512 * 1024;

export const SAVE_API_ERRORS = [
  "signedOut",
  "tooLarge",
  "malformed",
  "invalid",
  "unreadable",
  "newerExists",
] as const;

export type SaveApiError = (typeof SAVE_API_ERRORS)[number];

/** `save` is a versioned save file, decoded by the save codec rather than here. */
export const downloadResponseSchema = z.object({ save: z.unknown() });

export const errorResponseSchema = z.object({
  error: z.enum(SAVE_API_ERRORS),
  detail: z.string().optional(),
  savedAt: z.number().optional(),
});

export type ErrorResponse = z.infer<typeof errorResponseSchema>;
