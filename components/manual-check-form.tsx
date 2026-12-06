"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Offered when the automatic check couldn't open the site. */
export function ManualCheckForm({ url, reason }: { url: string; reason: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const company = String(new FormData(event.currentTarget).get("company") || "");
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ kind: "manual", email, url, note: reason, company }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setStatus("error");
        setMessage(data?.error || "We couldn't save that. Email rob@designimp.com with the address.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("We couldn't save that. Email rob@designimp.com with the address.");
    }
  }

  return (
    <div id="manual-check" className="mt-4 rounded-2xl border border-border bg-card px-4 py-4 sm:px-5">
      <p className="text-sm font-medium text-foreground">Rob can check it by hand instead</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
        Some websites turn away automatic checks, and that isn&apos;t a sign anything is wrong.
        Leave your email and Rob will look over{" "}
        {url.replace(/^https?:\/\//i, "").replace(/\/$/, "")} by hand and send you the same checklist.
      </p>
      {status === "sent" ? (
        <p className="mt-4 rounded-2xl border border-good/30 bg-good/10 px-4 py-3 text-sm text-foreground" role="status">
          Thanks. Rob will send the checklist to {email}.
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="manual-email" className="sr-only">
              Email
            </Label>
            <Input
              id="manual-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-11 rounded-full px-4 text-base md:text-base"
              placeholder="you@clinic.co.uk"
            />
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="manual-company">Company</label>
            <input id="manual-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <Button type="submit" disabled={status === "sending"} className="h-11 rounded-full px-5 text-sm">
            {status === "sending" ? "Sending…" : "Check it for me"}
          </Button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-3 text-sm text-bad" role="alert">
          {message}
        </p>
      ) : null}
    </div>
  );
}
