import type { Lead } from "./types";

const LABEL: Record<string, string> = { fail: "Fix", warn: "Tidy", pass: "Fine", na: "Skipped" };
const ORDER: Record<string, number> = { fail: 0, warn: 1, pass: 2, na: 3 };

function host(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Plain-text copy of a check, for the "email me this report" option. */
export function reportEmail(lead: Lead, checkLink: string): { subject: string; text: string } {
  const site = host(lead.url);
  const findings = [...lead.findings].sort((a, b) => (ORDER[a.status] ?? 9) - (ORDER[b.status] ?? 9));
  const lines: string[] = [];
  lines.push(`Hi${lead.name ? ` ${lead.name.split(/\s+/)[0]}` : ""},`);
  lines.push("");
  lines.push(`Here is the clinic website check for ${site}, as you asked.`);
  lines.push("");
  lines.push(`Score: ${lead.score ?? "?"} out of 100`);
  if (lead.verdict) lines.push(lead.verdict);
  lines.push("");
  for (const item of findings) {
    lines.push(`[${LABEL[item.status] ?? item.status}] ${item.title}`);
    if (item.summary) lines.push(`  ${item.summary}`);
    for (const quote of item.quotes.slice(0, 2)) {
      lines.push(`  Found: "${quote.text}"${quote.pageLabel ? ` (${quote.pageLabel})` : ""}`);
    }
    if (item.status !== "pass" && item.status !== "na" && item.impact) {
      lines.push(`  Why it matters: ${item.impact}`);
    }
    lines.push("");
  }
  lines.push(`Run the check again any time: ${checkLink}`);
  lines.push("");
  lines.push(
    "If you'd like to see how the homepage could look with these fixed, reply to this email and I'll make you a free before-and-after from your own photos and words. No obligation.",
  );
  lines.push("");
  lines.push("Best,");
  lines.push("Rob");
  lines.push("Design Imp, https://designimp.com");
  return { subject: `Your website check for ${site}: ${lead.score ?? "?"} out of 100`, text: lines.join("\n") };
}
