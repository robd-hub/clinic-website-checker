import { reportEmail } from "./report-email";
import type { Lead } from "./types";

/**
 * Sends the "email me this report" copy through Resend, when it is set up.
 * Returns false when it isn't configured or the send fails. The lead is
 * saved either way, so Rob can send it by hand.
 */
export async function sendReportEmail(lead: Lead, origin: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.REPORT_FROM_EMAIL;
  if (!key || !from) return false;
  const link = `${origin}/?${new URLSearchParams({ url: lead.url }).toString()}`;
  const { subject, text } = reportEmail(lead, link);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${key}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [lead.email],
        reply_to: process.env.REPORT_REPLY_TO || "rob@designimp.com",
        subject,
        text,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error("report email status", response.status);
      return false;
    }
    return true;
  } catch (error) {
    console.error("report email failed", error instanceof Error ? error.message : error);
    return false;
  }
}
