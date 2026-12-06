import { scoreChecks, verdictFor } from "./analyze";
import type { CheckResult, Report } from "./types";

const HOME = "https://physio.example/";
const CONTACT = "https://physio.example/contact/";

const checks: CheckResult[] = [
  {
    id: "outdated",
    title: "Up to date",
    status: "fail",
    summary: "There is still a coronavirus notice on the homepage, and the copyright year is 2021.",
    quotes: [
      {
        text: "Due to COVID-19 we are currently offering telephone consultations only.",
        pageUrl: HOME,
        pageLabel: "Homepage",
      },
      { text: "© 2021 Example Physio", pageUrl: HOME, pageLabel: "Homepage" },
    ],
    impact: "A notice from 2020 makes people wonder whether the clinic is still open, and they ring the next one.",
  },
  {
    id: "map",
    title: "Map",
    status: "pass",
    summary: "The map on the contact page loads and shows the clinic.",
    quotes: [],
  },
  {
    id: "code",
    title: "Stray code",
    status: "pass",
    summary: "No template code is showing on the pages we read.",
    quotes: [],
  },
  {
    id: "phone",
    title: "Phone number",
    status: "warn",
    summary: "The number is near the top, but it isn't a link, so people on a phone can't tap to call.",
    quotes: [{ text: "Call us on 01522 000000", pageUrl: HOME, pageLabel: "Homepage" }],
    impact: "Most visitors are on a phone. If they have to copy the number by hand, some won't bother.",
  },
  {
    id: "cta",
    title: "A clear way to get in touch",
    status: "pass",
    summary: "There is a clear Book now link on the homepage.",
    quotes: [],
  },
  {
    id: "writing",
    title: "Spelling and repeated text",
    status: "warn",
    summary: "One obvious slip on the contact page.",
    quotes: [{ text: "Our recieption is open from 8am.", pageUrl: CONTACT, pageLabel: "Contact page" }],
    impact: "Small slips make a careful clinic look careless.",
  },
  {
    id: "regulator",
    title: "Professional register",
    status: "pass",
    summary: "The site says the physiotherapists are registered with the HCPC.",
    quotes: [],
  },
  {
    id: "https",
    title: "Secure connection",
    status: "pass",
    summary: "The site is on HTTPS with a valid certificate.",
    quotes: [],
  },
  {
    id: "mobile",
    title: "Works on a phone",
    status: "pass",
    summary: "The page is set up to fit a phone screen.",
    quotes: [],
  },
  {
    id: "meta",
    title: "Google title and description",
    status: "fail",
    summary: "The homepage title is just “Home”, and there is no description.",
    quotes: [{ text: "Home", pageUrl: HOME, pageLabel: "Homepage" }],
    impact: "Google shows the title in search results. “Home” tells nobody what the clinic does or where it is.",
  },
];

const { score, note } = scoreChecks(checks);

/** A made-up report for the landing page, so people know what they'll get. */
export const SAMPLE_REPORT: Report = {
  url: HOME,
  finalUrl: HOME,
  hostname: "Example physio clinic",
  fetchedAt: "2026-12-01T10:00:00.000Z",
  score,
  verdict: verdictFor(score),
  scoreNote: note,
  checks,
  pages: [
    { url: HOME, role: "home", label: "Homepage", ok: true },
    { url: CONTACT, role: "contact", label: "Contact page", ok: true },
  ],
};
