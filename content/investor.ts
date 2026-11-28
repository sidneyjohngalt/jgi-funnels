/**
 * Investor funnel content slots. Anything left as `null` shows a clearly marked placeholder.
 * Paste real values here as Sidney supplies them. Keep README's placeholder list in step.
 */

/* ------------------------------------------------------------------ */
/* WebinarKit (Pro)                                                     */
/* ------------------------------------------------------------------ */
/**
 * In WebinarKit: event settings > Design > "Embed a registration widget on your site"
 * > View setup instructions. WebinarKit gives two snippets:
 *   Step 1: an HTML snippet (the inline form). It can appear several times on a page.
 *   Step 2: a script. It must load once per page, after the forms.
 * Paste them below as plain strings. The lander renders Step 1 in the hero and again
 * near the bottom, and loads Step 2 once.
 *
 * For the custom thank you page (/registered), switch the toggle to the thank you widget
 * and paste those two snippets into `thankYou`. In WebinarKit, set the event's thank you
 * page to: https://<funnel domain>/registered
 *
 * Embed code is public page markup, not a secret, so it is fine to keep it here.
 */
export const WEBINARKIT: {
  registration: { html: string; script: string } | null;
  thankYou: { html: string; script: string } | null;
  replay: { html: string; script: string } | null;
} = {
  registration: null, // TODO(Sidney): paste WebinarKit registration embed (Step 1 html, Step 2 script)
  thankYou: null, // TODO(Sidney): paste WebinarKit thank you embed
  replay: null, // TODO(Sidney): paste WebinarKit replay embed for /replay
};

/** Replay page (/replay). The closing date must be real: no fake countdowns. */
export const REPLAY = {
  closesOn: null as string | null, // e.g. "Friday, November 20". TODO(Sidney): how many days the replay stays open
  nextSession: null as string | null, // e.g. "Tuesday, December 1 at 7 pm Eastern". TODO(Sidney)
};

/** Shown on the registered and confirmation pages. Leave null to hide the line. */
export const CONTACT = {
  emailSender: null as string | null, // e.g. "michael@johngaltinstitute.com". TODO(Sidney)
  textFromNumber: null as string | null, // TODO(Sidney): number reminders and personal texts come from (after A2P approval)
  textFromName: null as string | null, // e.g. "Sidney Pengilly". TODO(Sidney)
};

/** TODO(counsel): approved plain-words risk statement for the confirmation page. */
export const RISK_STATEMENT: string | null = null;

/** Shown under the form. Keep in step with the WebinarKit event schedule. */
export const WEBINAR = {
  title: "The Stakeholder Webinar",
  lengthMinutes: 60,
  scheduleNote: null as string | null,
  nextSessionIso: null as string | null, // e.g. "2026-12-01T19:00:00-05:00". TODO(Sidney): next session; until then a labelled sample date shows
};

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */
export const MEDIA = {
  appTour: {
    src: "https://s3.amazonaws.com/webflow-prod-assets/6ace6cba9e3d2ce35f9649e8/6af7553ebf2872059d170fea_et-tour-1080.mp4",
    poster: "https://s3.amazonaws.com/webflow-prod-assets/6ace6cba9e3d2ce35f9649e8/6af7553f6f2b70c745c3a01e_et-tour-poster.webp",
  },
  landerIntro: null as string | null, // TODO(Sidney): 60 to 90 second video, Michael on what the briefing covers and who it is for
  registeredMain: null as string | null, // TODO(Sidney): main video on /registered: due diligence or "why now"
  welcomeFromMichael: null as string | null, // TODO(Sidney): main video on /confirmed: the 6-minute due diligence video, first minute is the welcome (Sidney OK, 28 Nov; script: section 1 of the scripts doc)
  founderFilm: "https://jgi-media.b-cdn.net/founder-story-1080.mp4" as string | null,
  appExplainer: "https://jgi-media.b-cdn.net/et-film/ET-App-Explainer-1080p.mp4" as string | null,
  proformaExplainer: null as string | null, // TODO(Sidney)
  testimonials: [
    { label: "Version 2.0 advisor", src: null as string | null },
    { label: "Version 3.0 advisor", src: null as string | null },
  ], // TODO(Sidney): testimonial video URLs (permission granted)
};

/** TODO(Sidney): one-to-one pitch deck link. */
export const PITCH_DECK_URL: string | null = null;

/* ------------------------------------------------------------------ */
/* Data room (NDA signers only)                                        */
/* ------------------------------------------------------------------ */
export type DataRoomDoc = { id: string; title: string; url: string | null };
export type DataRoomSection = { id: string; title: string; explainer: string; docs: DataRoomDoc[] };

export const DATA_ROOM: DataRoomSection[] = [
  {
    id: "opportunity",
    title: "Opportunity",
    explainer: "The problem we solve, who it is for, and why now.",
    docs: [{ id: "opportunity-overview", title: "Opportunity overview", url: null }],
  },
  {
    id: "technology",
    title: "Technology",
    explainer: "How the version 4.0 app works and what it is built on.",
    docs: [{ id: "technology-overview", title: "Technology overview", url: null }],
  },
  {
    id: "resources",
    title: "Resources",
    explainer: "Films, walkthroughs and background reading to explore at your own pace.",
    docs: [{ id: "resources-library", title: "Resource library", url: null }],
  },
  {
    id: "economics",
    title: "Economics",
    explainer: "The proforma and the thinking behind it.",
    docs: [{ id: "proforma", title: "Proforma", url: null }],
  },
  {
    id: "agreement",
    title: "Agreement",
    explainer: "The participation agreement and prospectus, for you and your advisors to read.",
    docs: [
      { id: "prospectus", title: "Stakeholder prospectus", url: null },
      { id: "agreement", title: "Participation agreement", url: null },
    ],
  },
  {
    id: "corporate",
    title: "Corporate",
    explainer: "Company documents, structure and the cap table.",
    docs: [{ id: "cap-table", title: "Cap table", url: null }],
  },
  {
    id: "reviews",
    title: "Reviews",
    explainer: "What advisors who used earlier versions have said.",
    docs: [{ id: "reviews", title: "Advisor reviews", url: null }],
  },
];
// TODO(Sidney): data room links for every document above.

/* ------------------------------------------------------------------ */
/* Question videos: one short answer per question Michael gets asked.  */
/* Draft topics only. Michael should replace them with the questions   */
/* he actually hears most. TODO(Michael)                               */
/* ------------------------------------------------------------------ */
/**
 * Short written answers sit beside each video so the page is complete before the videos exist.
 * Facts come only from the brief, the prospectus and the investor teaser.
 * TODO(Sidney): approve the wording.
 */
export type QA = {
  question: string;
  answer: string;
  src: string | null;
  minutes?: number;
  /** false = text only, no video slot. */
  video?: boolean;
  /** Note on the video placeholder while there is no video. */
  videoNote?: string;
  link?: { href: string; label: string };
  /** Marked placeholders still to clear, e.g. "COUNSEL: ..." or "CHECK Michael: ...". */
  flags?: string[];
};

export const QUESTIONS_BEFORE_BRIEFING: QA[] = [
  {
    question: "What is Estate Transformation, in two minutes?",
    answer:
      "A phone-first app that helps people organize, inventory and value everything they own during their lifetime, so their family inherits a finished file, not a project. Advisor Transformation is the version financial advisors offer to their clients.",
    src: null,
  },
  {
    question: "Why is Michael the person to build this?",
    answer:
      "He has worked on this problem since 2001. Version 2.0 reached about 400 advisor offices and thousands of estates. In 2021 he spent 18 months as personal representative of his own parents' estate, and that experience shaped version 4.0.",
    src: null,
  },
  {
    question: "What will I hear at the briefing, and what will I not be asked to do?",
    answer:
      "The problem, Michael's story, the two platforms and how the Venture Studio raise works, then your questions, live. No payment is taken at the briefing. At the end, you can apply for a one to one call if you would like to look closer.",
    src: null,
  },
  {
    question: "Who is the briefing for?",
    answer:
      "Financial advisors and RIAs, family offices, private capital partners and professionals who want to take an active part in building version 4.0. It is not for anyone looking for quick or promised returns.",
    src: null,
  },
];

/**
 * Confirmation page questions (Sidney approved the list and order, 28 Nov, via HQ; Needs Sidney 120 and 121;
 * corrected 28 Nov 15:45 Chicago: risks question removed, question 4 is now "What's in it for me?").
 * Every answer is complete as text; the video is a bonus (older readers read). Paragraphs are split on a blank
 * line. `video: false` = text only. `flags` show as marked placeholders on the page until cleared.
 * Scripts: section 6 of the Confirmation page video scripts doc. Michael records 1, 2, 4 and 6 first.
 * Risk stays covered by the main video's "The hard parts" chapter and the data room Risk Factors.
 * Revisit the list after the first 10 calls, using play rates and Michael's notes.
 */
export const QUESTIONS_BEFORE_CALL: QA[] = [
  {
    question: "Who is behind this, and how can I check you?",
    answer:
      "John Galt Institute, Inc. is based at 101 N. Tryon St. in Charlotte, North Carolina, and has been incorporated since 2013. CEO Michael Gegelman built the first estate organizer for his own clients in 2001, version 2.0 reached about 400 advisor offices, and he has led the company since 2014. He works with three co-founders: T.D. Mangrum, Chief Operating Officer, Mair Ahmed, Chief Technology Officer, and Sidney Pengilly, Chief Strategy Officer.\n\nYou do not have to take our word for any of it. The incorporation papers, the Stakeholder Prospectus and the agreement are in the data room, and you are welcome to search for us and bring whatever you find to the call.",
    src: null,
    flags: ["CHECK Michael: state of incorporation"],
  },
  {
    question: "What is a contractual participation unit, and what is it not?",
    answer:
      "A contractual participation unit is a right written into the Venture Studio Stakeholder Agreement, such as project, revenue or acquisition participation, depending on your seat. It is not stock, it gives no ownership of or vote in the company, and it promises no payment. Only the signed agreement creates any right, and the full terms are in the data room.",
    src: null,
    flags: ["COUNSEL: wording to be reviewed"],
  },
  {
    question: "Where is this going, and what does the raise pay for?",
    answer:
      "We are early stage, so here is the road first. Version 4.0 of Estate Transformation is being built in house as a phone-first app. The plan follows steps rather than dates on a wall: build it, test it with real families and advisors, launch carefully, measure, then grow. The product roadmap is in the data room.\n\nThe raise pays for that road, which we call the Assembly to Launch stage: building and launching version 4.0 of Estate Transformation and Advisor Transformation, advisor onboarding, reaching families directly, the referral program, privacy and security, legal and compliance readiness, and working capital. Of $7.14M in total, $2.417M is committed, from Michael's own financing of the work so far and earlier private financing, and $4,719,984 is still to come. The full use of proceeds is in the Stakeholder Prospectus.",
    src: null,
    flags: ["COUNSEL: \"committed\" for earlier financing (Needs Sidney 115c)"],
  },
  {
    question: "What's in it for me? Why would I take part?",
    answer:
      "Most people who take part start with the problem. Every estate leaves a family to find, sort and value what was left behind, and we want every family to inherit a finished file, not a project. Taking part now means helping build that from the start.\n\nWhat you can gain depends on your seat, as the agreement sets it out. A Gold Advisor can offer the platform to their own clients and stay connected with the heirs, which matters because more than 70% of heirs are likely to change advisors after inheriting. A Silver Collaborator takes a part in building and growing the product. A Platinum Capital Partner helps fund the launch stage.\n\nDepending on the seat, contractual participation units can include project, revenue and acquisition participation, but only as the signed agreement gives them. None of it is a promise of payment.\n\nThe opportunity is large. About $124 trillion in US wealth is expected to change hands through 2048, and more than 30 million US estates are expected to open by 2035. Our proforma shows projections built on industry data and real numbers. They are assumptions that can change, not promises, and they say nothing about what any participant will receive. The proforma and its sources are in the Economics folder of the data room, so you can test each assumption yourself, ideally with your own adviser.",
    src: null,
    flags: ["COUNSEL: participation lines (what each seat can gain, what units can include)"],
  },
  {
    question: "Where's the app today?",
    answer:
      "Version 4.0 is being built in house as a phone-first app, on the experience of version 2.0 in about 400 advisor offices. Version 3.0 was built but held back, because the technology was not yet good enough for what families needed. The app explainer on this page shows how it works, and Michael will show you the latest build on our call.",
    src: null,
    video: false,
    link: { href: "#app-explainer", label: "Watch the app explainer" },
    flags: ["CHECK Michael: where the build is today and when a first version is expected"],
  },
  {
    question: "What would my role be, and what is expected of me?",
    answer:
      "Every seat takes an active part; we are not looking for passive money. Silver Collaborators help build and grow the product, Gold Advisors bring the advisor's view and help with adoption, and Platinum Capital Partners contribute capital and relationships. What each seat contributes and receives is written into the agreement, so you know what is expected before you decide.",
    src: null,
    flags: ["CHECK Michael: the time or effort each seat expects"],
  },
  {
    question: "How much do I need, and who qualifies?",
    answer:
      "The minimum depends on the seat, and Michael will go through it with you on the call. Every participant is approved by the company, and approval can depend on fit, documentation and, where it applies, verification of accredited status.",
    src: null,
    video: false,
    flags: ["CHECK Sidney: state the minimum per seat here once approved (Needs Sidney 84)", "COUNSEL: eligibility wording"],
  },
  {
    question: "What happens after our call?",
    answer:
      "Nothing is decided on the call. If you would like to go further, you sign the NDA to open the data room, review the agreement with your own attorney or CPA and, when you are ready, sign it electronically. The company then approves each participant. Contributions are sent by wire, and you confirm the wire instructions with Michael by phone before sending anything. You then receive a welcome pack and your onboarding.",
    src: null,
    video: false,
  },
];

/* ------------------------------------------------------------------ */
/* Design kit assets (main site CDN), 16 Nov.                          */
/* ------------------------------------------------------------------ */
const CDN = "https://s3.amazonaws.com/webflow-prod-assets/6ace6cba9e3d2ce35f9649e8/";
export const FOUNDER_FILM = {
  src: "https://jgi-media.b-cdn.net/founder-story-1080.mp4",
  mobileSrc: "https://jgi-media.b-cdn.net/founder-story-720.mp4",
  poster: "https://jgi-media.b-cdn.net/founder-poster.webp",
  captions: "https://jgi-media.b-cdn.net/founder-story.vtt",
};
export const IMAGES = {
  appCollage: CDN + "6af759ef76f20d2ef49fde40_et-hero-collage.webp",
  michaelOffice: CDN + "6ad0e64e4bb32dd82d96409a_Michael_Gegelman_Office_Portrait.webp",
  michaelHeadshot: CDN + "6acebf69d88ec909625d3b61_michael-gegelman.jpg",
  canoe: CDN + "6acfaaab550b1f58c3bd9018_home-estate-photo.jpg",
  advisorCouple: CDN + "6acfb6b6bc1e15523d83b38b_Warm%20Consultation%20with%20an%20Elderly%20Couple.webp",
  desk2001: CDN + "6ad10ebccce7d13b211d0b22_pv-story-desk-2001.webp",
  appDashboard: CDN + "6af7553d13141bcdfdbfdce3_et-app2-dashboard.webp",
  appWho: CDN + "6af757ff7cae1e3e722ce4d7_et-app4-who.webp",
  skyline: CDN + "6acebf6a6031ec58aec527c3_jgi-epicenter-wide-p-1600.jpg",
};

/** The briefing in four parts, in order. */
export const AGENDA = [
  { label: "The problem", title: "Why settlement breaks down.", body: "Transfer is the easy part. Settlement is where estates stall, and families pay for it in months." },
  { label: "The story", title: "The estate that changed everything.", body: "From the first organizer in 2001 to the 18 months Michael spent settling his own parents' estate." },
  { label: "The platforms", title: "One living record, on the phone.", body: "Estate Transformation for families and Advisor Transformation for financial advisors: what version 4.0 does and who it is for." },
  { label: "The Venture Studio", title: "How the raise works.", body: "What the raise funds, how contractual participation units work, and how you can take part. Then your questions, live." },
];

export const DISCLAIMER =
  "This webinar is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any security.";

/* ------------------------------------------------------------------ */
/* Shared pitch: the same message on every page of the funnel          */
/* Figures come only from the brief and johngaltinstitute.com/claims.   */
/* ------------------------------------------------------------------ */

/** One line, matching the site's Venture Studio page. */
export const BIG_IDEA = "Help build the infrastructure for the $124 trillion wealth transfer.";

export const KEY_FIGURES = [
  { value: "$124T", label: "US wealth expected to change hands through 2048" },
  { value: "30M+", label: "US estates expected to open by 2035" },
  { value: "16 months", label: "average time to settle an estate" },
];

/** Why now, for the confirmation page's urgency line. */
export const WHY_NOW =
  "About 4.1 million Americans turn 65 each year through 2027, the most ever, and more than 30 million US estates are expected to open by 2035. Each of those estates needs someone to find, list and value everything in it.";

export const STAKEHOLDER_CLASSES = [
  {
    id: "silver",
    name: "Silver Collaborator",
    who: "Professionals and partners",
    what: "Put your expertise and capital behind the build and launch.",
  },
  {
    id: "gold",
    name: "Gold Advisor",
    who: "Established financial advisors",
    what: "Offer Advisor Transformation to your own clients, subject to eligibility.",
  },
  {
    id: "platinum",
    name: "Platinum Capital Partner",
    who: "Capital partners",
    what: "Fund the Assembly to Launch stage that takes version 4.0 to market.",
  },
];

/** The site's "Five steps, at your own pace", so every page shows the same road. */
export const STAKEHOLDER_PATH = [
  "Attend the briefing",
  "Meet the CEO one to one",
  "Open the data room",
  "Review with your own attorney or CPA",
  "Sign the Stakeholder Agreement",
];

export const ACTIVE_PARTICIPATION =
  "Participation is through contractual participation units, for participants who take an active part. Terms, eligibility and seat availability are shared only in the briefing and the private data room.";
