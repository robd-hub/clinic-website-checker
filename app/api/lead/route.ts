import { parseLeadInput } from "@/lib/lead-input";
import { saveLead } from "@/lib/leads";
import { sendReportEmail } from "@/lib/mailer";

export const maxDuration = 15;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "We couldn't read that. Try again." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return Response.json({ ok: true, emailed: false });
  }

  const parsed = parseLeadInput(body);
  if (!parsed.lead) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }
  const lead = parsed.lead;

  try {
    const [saved, emailed] = await Promise.all([
      saveLead(lead),
      lead.kind === "report" ? sendReportEmail(lead, new URL(request.url).origin) : Promise.resolve(false),
    ]);
    return Response.json({ ok: true, savedTo: saved.savedTo, emailed });
  } catch (error) {
    console.error("lead failed", error);
    return Response.json(
      { error: "We couldn't save that just now. Email rob@designimp.com and mention the website." },
      { status: 500 },
    );
  }
}
