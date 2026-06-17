"use client";

import { useState, useEffect } from "react";
import { track } from "@vercel/analytics";

type Attribution = {
  source: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  referrer: string;
};

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [currentTool, setCurrentTool] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");
  const [attr, setAttr] = useState<Attribution>({
    source: "",
    utmSource: "",
    utmMedium: "",
    utmCampaign: "",
    referrer: "",
  });

  // Capture acquisition attribution once on mount (client-side only).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setAttr({
      source: params.get("source") ?? params.get("ref") ?? "",
      utmSource: params.get("utm_source") ?? "",
      utmMedium: params.get("utm_medium") ?? "",
      utmCampaign: params.get("utm_campaign") ?? "",
      referrer: document.referrer ?? "",
    });
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "loading") return;
    setState("loading");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, currentTool, ...attr }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setState("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setState("ok");
      setMessage("You're on the list. We'll email you when early access opens.");
      // Conversion event — segmented by channel so we can compute
      // visitor->signup per source.
      track("waitlist_signup", {
        source: attr.source || attr.utmSource || "direct",
        hasTool: currentTool.trim().length > 0,
      });
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (state === "ok") {
    return (
      <div className="form-card">
        <p className="form-msg ok">{message}</p>
        <p className="form-note">
          Want to shape it? Reply to the confirmation email and tell us the one
          thing your current changelog tool gets wrong.
        </p>
      </div>
    );
  }

  return (
    <form className="form-card" onSubmit={onSubmit}>
      <div className="form-row">
        <input
          type="email"
          required
          placeholder="you@yourstartup.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
        />
        <button type="submit" disabled={state === "loading"}>
          {state === "loading" ? "Joining…" : "Reserve early access"}
        </button>
      </div>
      <div className="tool-q">
        <label htmlFor="currentTool">
          What do you use for release notes today? (optional)
        </label>
        <input
          id="currentTool"
          type="text"
          placeholder="e.g. nothing / a Notion page / AnnounceKit / GitHub releases"
          value={currentTool}
          onChange={(e) => setCurrentTool(e.target.value)}
        />
      </div>
      {state === "error" && <p className="form-msg err">{message}</p>}
      <p className="form-note">
        No spam, no shared lists. One email when early access opens. We don&apos;t
        have customers yet — you&apos;d be helping decide what this becomes.
      </p>
    </form>
  );
}
