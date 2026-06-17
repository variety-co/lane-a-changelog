import { describe, it, expect } from "vitest";
import { waitlistInputSchema, emptyToNull } from "../lib/waitlist";

describe("waitlistInputSchema", () => {
  it("accepts a valid email and normalizes case/whitespace", () => {
    const r = waitlistInputSchema.safeParse({ email: "  Founder@Example.COM " });
    expect(r.success).toBe(true);
    if (r.success) expect(r.data.email).toBe("founder@example.com");
  });

  it("rejects an invalid email", () => {
    expect(waitlistInputSchema.safeParse({ email: "not-an-email" }).success).toBe(
      false
    );
    expect(waitlistInputSchema.safeParse({ email: "" }).success).toBe(false);
  });

  it("keeps optional attribution fields and the tool answer", () => {
    const r = waitlistInputSchema.safeParse({
      email: "a@b.com",
      currentTool: "GitHub releases",
      utmSource: "reddit",
      source: "rsaas-post",
    });
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.currentTool).toBe("GitHub releases");
      expect(r.data.utmSource).toBe("reddit");
      expect(r.data.source).toBe("rsaas-post");
    }
  });

  it("emptyToNull collapses blanks to null but keeps real values", () => {
    expect(emptyToNull("")).toBeNull();
    expect(emptyToNull("   ")).toBeNull();
    expect(emptyToNull(undefined)).toBeNull();
    expect(emptyToNull("reddit")).toBe("reddit");
  });
});
