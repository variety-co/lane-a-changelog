import { z } from "zod";

// Demand-validation landing page only. Intentionally lean: the product
// (auth/Stripe) is NOT built yet (gated behind VAR-57 validation -> VAR-6).
const schema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

  // Neon Postgres — stores waitlist signups. Optional at build time so the
  // static landing page can render in CI without a DB; required at runtime
  // by the /api/waitlist route (checked there).
  DATABASE_URL: z.string().url().optional().or(z.literal("")),

  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_APP_NAME: z.string().default("Mergelog"),
});

function parse() {
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    console.error(
      "Invalid environment variables:",
      parsed.error.flatten().fieldErrors
    );
    throw new Error("Invalid environment variables");
  }
  return parsed.data;
}

export const env = parse();
