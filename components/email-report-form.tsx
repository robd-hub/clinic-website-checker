"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Report } from "@/lib/types";

export function EmailReportForm({ report }: { report: Report }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [emailed, setEmailed] = useState(false);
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
        body: JSON.stringify({
          kind: "report",
          email,
          url: report.finalUrl,
          score: report.score,
          verdict: report.verdict,
          findings: report.checks,
          pages: report.pages.map((page) => page.url),
          company,
        }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string; emailed?: boolean } | null;
      if (!response.ok) {
        setStatus("error");
        setMessage(data?.error || "We couldn't send that. Use the copy link above instead.");
        return;
      }
      setEmailed(Boolean(data?.emailed));
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("We couldn't send that. Use the copy link above instead.");
    }
  }

  return (
    <section id="email-report" className="mt-6 scroll-mt-6 rounded-3xl border border-border bg-card p-5 sm:p-7">
      <h2 className="text-lg font-semibold tracking-tight">Email me this report</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
        Not ready for anything else? Get a copy of the checklist for {report.hostname} to read later
        or pass to whoever looks after the website.
      </p>

      {status === "sent" ? (
        <p className="mt-5 rounded-2xl border border-good/30 bg-good/10 px-4 py-3 text-sm leading-relaxed text-foreground" role="status">
          {emailed
            ? `Sent. The report for ${report.hostname} is on its way to ${email}.`
            : `Thanks. Rob will email the report for ${report.hostname} to ${email}.`}
        </p>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="report-email">Email</Label>
            <Input
              id="report-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-12 rounded-full px-4 text-base md:text-base"
              placeholder="you@clinic.co.uk"
            />
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="report-company">Company</label>
            <input id="report-company" name="company" tabIndex={-1} autoComplete="off" />
          </div>
          <Button
            type="submit"
            variant="outline"
            disabled={status === "sending"}
            className="h-12 rounded-full px-6 text-base"
          >
            {status === "sending" ? "Sending…" : "Email me a copy"}
          </Button>
        </form>
      )}
      {status === "error" ? (
        <p className="mt-3 text-sm text-bad" role="alert">
          {message}
        </p>
      ) : null}
      {status !== "sent" ? (
        <p className="mt-3 text-xs text-muted-foreground">
          We&apos;ll use your email only for this report.{" "}
          <a href="/privacy" className="underline underline-offset-4 hover:text-foreground">
            Privacy
          </a>
        </p>
      ) : null}
    </section>
  );
}
