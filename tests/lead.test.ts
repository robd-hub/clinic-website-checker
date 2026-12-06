import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { parseLeadInput } from "../lib/lead-input";
import { reportEmail } from "../lib/report-email";
import { SAMPLE_REPORT } from "../lib/sample-report";

const FINDINGS = [
  { id: "phone", title: "Phone number", status: "warn", summary: "Not a link.", quotes: [], impact: "People can't tap it." },
  { id: "https", title: "Secure connection", status: "pass", summary: "Fine.", quotes: [] },
  { id: "meta", title: "Google title", status: "fail", summary: "Title is Home.", quotes: [{ text: "Home", pageUrl: "https://a.example/", pageLabel: "Homepage" }], impact: "Says nothing." },
];

describe("lead input", () => {
  it("keeps the before-and-after request as it was: name, email, url and score", () => {
    const missingName = parseLeadInput({ email: "a@b.co.uk", url: "https://a.example/", score: 70 });
    assert.equal(missingName.error, "Add your name so Rob knows who to reply to.");
    const ok = parseLeadInput({ name: "Alex", email: "A@B.co.uk", url: "https://a.example/", score: 70 });
    assert.equal(ok.lead?.kind, "mockup");
    assert.equal(ok.lead?.email, "a@b.co.uk");
    assert.equal(ok.lead?.score, 70);
  });

  it("lets a report copy go without a name, but not without a score", () => {
    const ok = parseLeadInput({ kind: "report", email: "a@b.co.uk", url: "https://a.example/", score: 64, findings: FINDINGS });
    assert.equal(ok.lead?.kind, "report");
    assert.equal(ok.lead?.findings.length, 3);
    const noScore = parseLeadInput({ kind: "report", email: "a@b.co.uk", url: "https://a.example/" });
    assert.ok(noScore.error);
  });

  it("takes a hand check with a bare address and no score", () => {
    const ok = parseLeadInput({ kind: "manual", email: "a@b.co.uk", url: "clinic.example", note: "Blocked", findings: FINDINGS });
    assert.equal(ok.lead?.url, "https://clinic.example");
    assert.equal(ok.lead?.score, null);
    assert.equal(ok.lead?.findings.length, 0);
    assert.equal(ok.lead?.note, "Blocked");
    assert.ok(parseLeadInput({ kind: "manual", email: "a@b.co.uk", url: "" }).error);
  });

  it("rejects a bad email and treats an unknown kind as a before-and-after", () => {
    assert.equal(parseLeadInput({ kind: "report", email: "nope", url: "https://a.example/", score: 1 }).error, "That email doesn't look right.");
    assert.equal(parseLeadInput({ kind: "spam", name: "Al", email: "a@b.co.uk", url: "https://a.example/", score: 1 }).lead?.kind, "mockup");
  });
});

describe("report email", () => {
  it("lists Fix items first and signs off as Rob", () => {
    const { lead } = parseLeadInput({ kind: "report", email: "a@b.co.uk", url: "https://www.a.example/", score: 64, verdict: "Some work.", findings: FINDINGS });
    assert.ok(lead);
    const { subject, text } = reportEmail(lead, "https://check.designimp.com/?url=x");
    assert.equal(subject, "Your website check for a.example: 64 out of 100");
    assert.ok(text.indexOf("[Fix] Google title") < text.indexOf("[Tidy] Phone number"));
    assert.ok(text.indexOf("[Tidy] Phone number") < text.indexOf("[Fine] Secure connection"));
    assert.ok(!text.includes("Why it matters: undefined"));
    assert.ok(text.trimEnd().endsWith("Design Imp, https://designimp.com"));
  });
});

describe("sample report", () => {
  it("scores the way the real check would", () => {
    assert.equal(SAMPLE_REPORT.score, 70);
    assert.equal(SAMPLE_REPORT.checks.length, 10);
  });
});
