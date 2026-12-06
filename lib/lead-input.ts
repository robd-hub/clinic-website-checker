import type { CheckStatus, Lead, LeadFinding, LeadKind, Quote } from "./types";

const STATUSES = new Set<CheckStatus>(["pass", "fail", "warn", "na"]);
const KINDS = new Set<LeadKind>(["mockup", "report", "manual"]);

function clip(value: string, max: number): string {
  const clean = value.replace(/\s+/g, " ").trim();
  return clean.length > max ? clean.slice(0, max) : clean;
}

function isQuote(value: unknown): value is Quote {
  if (!value || typeof value !== "object") return false;
  const quote = value as Quote;
  return typeof quote.text === "string" && typeof quote.pageUrl === "string";
}

export type LeadInput = { lead: Lead; error?: undefined } | { lead?: undefined; error: string };

/** Validates a POST to /api/lead. The honeypot is handled by the route. */
export function parseLeadInput(body: Record<string, unknown>, now = new Date()): LeadInput {
  const kind: LeadKind =
    typeof body.kind === "string" && KINDS.has(body.kind as LeadKind) ? (body.kind as LeadKind) : "mockup";
  const name = typeof body.name === "string" ? clip(body.name, 80) : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const rawUrl = typeof body.url === "string" ? clip(body.url, 300) : "";
  const verdict = typeof body.verdict === "string" ? clip(body.verdict, 240) : "";
  const rawScore = typeof body.score === "number" ? Math.round(body.score) : Number.NaN;
  const hasScore = Number.isFinite(rawScore) && rawScore >= 0 && rawScore <= 100;

  if (kind === "mockup" && name.length < 2) {
    return { error: "Add your name so Rob knows who to reply to." };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120) {
    return { error: "That email doesn't look right." };
  }

  let url = rawUrl;
  if (kind === "manual" && url && !/^[a-z][a-z0-9+.-]*:\/\//i.test(url)) {
    url = `https://${url}`;
  }
  if (!/^https?:\/\/[^\s/]+\.[^\s]+/i.test(url)) {
    return {
      error:
        kind === "manual"
          ? "Add the website address so Rob knows which site to check."
          : "Check a website first, then ask for this.",
    };
  }
  if (kind !== "manual" && !hasScore) {
    return { error: "Check a website first, then ask for this." };
  }

  const findings: LeadFinding[] = [];
  if (kind !== "manual" && Array.isArray(body.findings)) {
    for (const item of body.findings.slice(0, 12)) {
      if (!item || typeof item !== "object") continue;
      const finding = item as LeadFinding;
      if (typeof finding.title !== "string" || !STATUSES.has(finding.status)) continue;
      const quotes = Array.isArray(finding.quotes)
        ? finding.quotes.filter(isQuote).slice(0, 4).map((quote) => ({
            text: clip(quote.text, 300),
            pageUrl: clip(quote.pageUrl, 300),
            pageLabel: clip(quote.pageLabel || "", 40),
          }))
        : [];
      findings.push({
        id: clip(String(finding.id || ""), 40),
        title: clip(finding.title, 80),
        status: finding.status,
        summary: clip(String(finding.summary || ""), 400),
        impact: finding.impact ? clip(String(finding.impact), 300) : undefined,
        quotes,
      });
    }
  }

  const pages =
    kind !== "manual" && Array.isArray(body.pages)
      ? body.pages
          .filter((item): item is string => typeof item === "string")
          .slice(0, 8)
          .map((item) => clip(item, 300))
      : [];

  return {
    lead: {
      id: crypto.randomUUID(),
      createdAt: now.toISOString(),
      kind,
      name,
      email,
      url,
      score: kind === "manual" || !hasScore ? null : rawScore,
      verdict: kind === "manual" ? "" : verdict,
      findings,
      pages,
      note: kind === "manual" && typeof body.note === "string" ? clip(body.note, 300) : undefined,
    },
  };
}
