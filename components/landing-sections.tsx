import { ReportView } from "@/components/report";
import { SAMPLE_REPORT } from "@/lib/sample-report";

const LOOKS_FOR = [
  "Old COVID notices, past closure dates, a tired copyright year, or news that stopped years ago",
  "A map that shows an error instead of the clinic",
  "Template code left visible, such as [form id=\"1\"]",
  "A phone number people can tap, near the top on a phone",
  "An obvious way to book or get in touch",
  "Repeated paragraphs and obvious spelling slips",
  "The UK register for the profession, where it fits",
  "A secure connection",
  "A layout that fits a phone screen",
  "The title and description Google shows",
];

const BANDS = [
  { range: "85 to 100", text: "In good shape. Only small things left to tidy." },
  { range: "70 to 84", text: "Patients can use it, but a few things may put people off." },
  { range: "45 to 69", text: "Several things are getting in the way of new patients." },
  { range: "0 to 44", text: "Likely losing enquiries. Start with the items marked Fix." },
];

const WORK = [
  {
    name: "Ayuri Beauty",
    detail: "A website for a beauty salon",
    href: "https://designimp.com/work/ayuri-beauty",
  },
  {
    name: "WellSway Dance Studio",
    detail: "A website for a dance studio in Lincoln",
    href: "https://designimp.com/work/wellsway",
  },
];

/** Shown before a check runs. Hidden while a check is loading or showing a result. */
export function LandingIntro() {
  return (
    <div className="landing-only mx-auto max-w-3xl px-5 pt-12 sm:pt-16">
      <section id="check-overview">
        <h2 className="text-2xl font-semibold tracking-tight">What the check looks at</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          Ten things that make a clinic site feel closed, hard to call, or out of date. Each one
          that needs work includes what we found, and why it matters to patients.
        </p>
        <ol className="mt-6 grid gap-3 sm:grid-cols-2">
          {LOOKS_FOR.map((item, index) => (
            <li key={item} className="rounded-2xl border border-border bg-card px-4 py-4 text-sm leading-relaxed">
              <span className="mb-1 block text-xs font-semibold text-gold">
                {String(index + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section id="sample-report" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">What you get back</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          Here is an example for a made up physio clinic, so you know what to expect before you
          paste your own address.
        </p>
        <details className="group mt-6">
          <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-gold/40 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-gold hover:bg-accent [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">See an example report</span>
            <span className="hidden group-open:inline">Hide the example</span>
            <span aria-hidden="true" className="text-gold transition-transform group-open:rotate-90">
              →
            </span>
          </summary>
          <div className="mt-6">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Example report, not a real clinic
            </p>
            <ReportView report={SAMPLE_REPORT} linkValue="" sample />
          </div>
        </details>
      </section>
    </div>
  );
}

/** Always shown: how the number is worked out, and who is behind the tool. */
export function AboutTheCheck() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-16 pt-12 sm:pt-16">
      <section id="how-scored">
        <h2 className="text-2xl font-semibold tracking-tight">How the score works</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          Each of the ten checks counts the same. Fine scores full marks, Tidy scores half, and
          Fix scores nothing. If a check doesn&apos;t apply, such as a site with no map, it is left
          out and the score is worked out from the rest, so you aren&apos;t marked down for it.
        </p>
        <dl className="mt-6 overflow-hidden rounded-3xl border border-border bg-card">
          {BANDS.map((band) => (
            <div
              key={band.range}
              className="flex flex-col gap-1 border-b border-border px-4 py-3 last:border-b-0 sm:flex-row sm:gap-4 sm:px-5"
            >
              <dt className="w-28 shrink-0 text-sm font-semibold text-gold">{band.range}</dt>
              <dd className="text-sm leading-relaxed text-foreground">{band.text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">
          It is an automatic read of the public pages, so treat it as a quick health check, not a
          full review.
        </p>
      </section>

      <section id="who-built-this" className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Who built this</h2>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
          The check is made by Rob Doughty at{" "}
          <a
            href="https://designimp.com"
            className="text-foreground underline decoration-gold/50 underline-offset-4 hover:decoration-gold"
          >
            Design Imp
          </a>
          , a small web design studio in Lincoln that builds websites for small businesses. It is
          free to use, and there is nothing to sign up for.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {WORK.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="block rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-gold/60"
              >
                <span className="block font-medium text-foreground">
                  {item.name} <span aria-hidden="true" className="text-gold">→</span>
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">{item.detail}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          We only read public pages, the same ones any visitor sees. Your result isn&apos;t saved.
          Nothing is kept unless you ask for a copy by email or a before-and-after, and then only
          what the{" "}
          <a href="/privacy" className="text-foreground underline underline-offset-4">
            privacy page
          </a>{" "}
          lists.
        </p>
      </section>
    </div>
  );
}
