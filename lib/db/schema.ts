import { pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

// Waitlist signups for the changelog-generator demand test (VAR-57).
// One row per email. `source` / UTM fields let us compute
// visitor->signup conversion per acquisition channel.
export const waitlistSignups = pgTable(
  "waitlist_signups",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull(),
    // Free-text answer to "what changelog tool do you use today?"
    currentTool: text("current_tool"),
    // Acquisition attribution (captured from query string on the landing page).
    source: text("source"),
    utmSource: text("utm_source"),
    utmMedium: text("utm_medium"),
    utmCampaign: text("utm_campaign"),
    referrer: text("referrer"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => ({
    emailIdx: uniqueIndex("waitlist_signups_email_idx").on(t.email),
  })
);
