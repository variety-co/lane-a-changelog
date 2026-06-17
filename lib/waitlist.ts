import { z } from "zod";

// Shared waitlist payload contract. Used by the API route and unit tests.
export const waitlistInputSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(320),
  currentTool: z.string().trim().max(200).optional().default(""),
  source: z.string().trim().max(100).optional().default(""),
  utmSource: z.string().trim().max(100).optional().default(""),
  utmMedium: z.string().trim().max(100).optional().default(""),
  utmCampaign: z.string().trim().max(100).optional().default(""),
  referrer: z.string().trim().max(500).optional().default(""),
});

export type WaitlistInput = z.infer<typeof waitlistInputSchema>;

// Normalize an empty string to null so attribution columns stay clean.
export function emptyToNull(value: string | undefined | null): string | null {
  if (value === undefined || value === null) return null;
  const trimmed = value.trim();
  return trimmed.length === 0 ? null : trimmed;
}
