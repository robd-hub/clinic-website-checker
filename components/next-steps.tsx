function nextLine(score: number): string {
  if (score >= 85) {
    return "Your site is in good shape. If you'd still like a fresh look, Rob can show you one for free.";
  }
  if (score >= 45) {
    return "Most of these are quick to fix. Rob can show you your homepage with them fixed, for free.";
  }
  return "Rob can show you how your homepage would look with all of this fixed, for free, using your own photos and words.";
}

/** Sits under the score card so the next step is visible before the long checklist. */
export function NextSteps({ score }: { score: number }) {
  return (
    <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-gold/30 bg-accent/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <p className="max-w-md text-base leading-relaxed text-foreground">{nextLine(score)}</p>
      <div className="flex shrink-0 flex-col gap-2 sm:items-end">
        <a
          href="#before-after"
          className="inline-flex h-11 items-center justify-center gap-1 rounded-full bg-gold px-5 text-sm font-medium text-[#1a1408] transition-colors hover:bg-gold-deep"
        >
          Get a free before-and-after <span aria-hidden="true">→</span>
        </a>
        <a
          href="#email-report"
          className="text-center text-sm text-muted-foreground underline decoration-border underline-offset-4 hover:text-foreground hover:decoration-gold"
        >
          or email me this report
        </a>
      </div>
    </div>
  );
}
