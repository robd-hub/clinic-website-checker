export type CheckStatus = "pass" | "fail" | "warn" | "na";

export type PageRole =
  | "home"
  | "contact"
  | "about"
  | "fees"
  | "blog"
  | "covid"
  | "other";

export type Quote = {
  text: string;
  pageUrl: string;
  pageLabel: string;
};

export type CheckResult = {
  id: string;
  title: string;
  status: CheckStatus;
  summary: string;
  quotes: Quote[];
  impact?: string;
};

export type FetchedPage = {
  url: string;
  role: PageRole;
  status: number;
  html: string;
  ok: boolean;
  error?: string;
};

export type SslReport = {
  secure: boolean;
  certificateValid: boolean;
  validTo?: string;
  error?: string;
  mixedContent: string[];
};

export type MapProbe = {
  src: string;
  ok: boolean;
  status?: number;
  body: string;
  error?: string;
};

export type ReportPage = {
  url: string;
  role: PageRole;
  label: string;
  ok: boolean;
};

export type Report = {
  url: string;
  finalUrl: string;
  hostname: string;
  fetchedAt: string;
  score: number;
  verdict: string;
  scoreNote?: string;
  checks: CheckResult[];
  pages: ReportPage[];
};

export type LeadFinding = {
  id: string;
  title: string;
  status: CheckStatus;
  summary: string;
  impact?: string;
  quotes: Quote[];
};

/**
 * mockup: the free before-and-after request.
 * report: "email me this report".
 * manual: the automatic check couldn't open the site, so Rob checks it by hand.
 */
export type LeadKind = "mockup" | "report" | "manual";

export type Lead = {
  id: string;
  createdAt: string;
  kind: LeadKind;
  name: string;
  email: string;
  url: string;
  score: number | null;
  verdict: string;
  findings: LeadFinding[];
  pages: string[];
  /** For a manual check: the error the visitor saw. */
  note?: string;
};
