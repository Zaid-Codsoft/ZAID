export interface ProjectData {
  /** Must match the slugified folder name under `Projects/`. */
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category: string;
  year: string;
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** For downloadable artifacts (e.g. browser extension zips) instead of a hosted site. */
  downloadUrl?: string;
  /** Short numbered "how to install" steps, shown when `downloadUrl` is set. */
  installSteps?: string[];
  featured?: boolean;
}

/**
 * ---------------------------------------------------------------------
 * How to add a new project
 * ---------------------------------------------------------------------
 * 1. Create `Projects/<YourProjectName>/` and add up to 10 images inside
 *    (see the repo README / scripts/sync-project-images.mjs for details).
 * 2. Add an entry below. `slug` must be the slugified folder name, e.g.
 *    "My Cool App" -> "my-cool-app", "AjaiaDocs" -> "ajaia-docs".
 * 3. Fill in the real description, tech stack, and live/repo links.
 * ---------------------------------------------------------------------
 */
export const projects: ProjectData[] = [
  {
    slug: "ajaia-docs",
    title: "Ajaia Docs",
    tagline: "Write together. Ship faster.",
    description:
      "Ajaia Docs is a fast, collaborative document editor for teams. It offers rich-text editing with autosave, quick imports from .txt, .md, and .docx files, and simple sharing with viewer or editor access — everything a team needs to write, review, and ship content together in one place.",
    category: "SaaS Productivity",
    year: "2026",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://ajaia-docs-mauve.vercel.app/",
    featured: true,
  },
  {
    slug: "auto-chase",
    title: "AutoChase",
    tagline: "Get paid, without the awkward follow-up.",
    description:
      "AutoChase tracks freelancers' and small studios' invoices and automatically emails clients with polite, escalating reminders after the due date — a friendly nudge, then a firmer follow-up, then a final notice — so you never have to send that email yourself. It includes a client directory, a live outstanding/overdue dashboard, and idempotent reminders that stop the instant an invoice is marked paid.",
    category: "SaaS Finance",
    year: "2026",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://auto-chase-nine.vercel.app/",
    featured: true,
  },
  {
    slug: "i-mobile",
    title: "iMobile",
    tagline: "UK retail platform for refurbished tech, repairs & trade-ins",
    description:
      "iMobile is a UK retail platform where customers buy certified refurbished phones, tablets, watches, and gadgets, book device repairs, and sell or trade in their old devices across a nationwide network of stores. As a Full Stack Developer on the team (2022–2025), I worked on the PHP/Laravel backend and PostgreSQL data layer, alongside React on the frontend — building and optimizing customer-facing features such as product browsing, checkout flows, and store-locator tools to improve performance and reliability across the site.",
    category: "E-commerce Platform",
    year: "2022 – 2025",
    techStack: ["PHP", "Laravel", "PostgreSQL", "React"],
    liveUrl: "https://www.imobile.co.uk/",
  },
  {
    slug: "grow-cycle",
    title: "GrowCycle",
    tagline: "Compare free quotes from trusted local home service pros",
    description:
      "GrowCycle is a home-services marketplace that connects homeowners with vetted local professionals — landscapers, plumbers, roofers, HVAC technicians, and remodelers — for free, no-obligation quotes. It pairs a state-by-state pro directory and service search with a learning center of how-to guides and a plant directory, plus GrowCycle Pro: CRM, marketing, and project-management tools that help service businesses manage leads and jobs in one place.",
    category: "Home Services Marketplace",
    year: "2026",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://growcycle.com/",
  },
  {
    slug: "dark-sheild",
    title: "Dark Pattern Shield",
    tagline: "A browser extension that flags manipulative shopping UI in real time",
    description:
      "Dark Pattern Shield is a Chrome extension that scans shopping sites as you browse and flags manipulative \"dark patterns\" — pre-checked add-ons, confusing decline options, fake scarcity claims, countdown timers, and hidden fees — surfacing a manipulation score and a plain-language explanation for each one it catches. Every detector can be toggled individually from the settings panel, and all scanning happens 100% locally in the browser, so nothing about your browsing ever leaves your device.",
    category: "Browser Extension",
    year: "2026",
    techStack: ["JavaScript", "Chrome Extension APIs", "HTML/CSS"],
    downloadUrl:
      "https://github.com/Zaid-Codsoft/Dark_sheild_Extension_Zip/archive/refs/heads/main.zip",
    installSteps: [
      "Download and unzip the file above.",
      'Inside the unzipped folder, find the nested zip named "Dark_Pattren_Shield_v0" and unzip it too — you\'ll see a "dist" folder inside.',
      "Open chrome://extensions in Chrome.",
      'Turn on "Developer mode" (top-right toggle).',
      'Click "Load unpacked" and select the "dist" folder.',
    ],
  },
  {
    slug: "no-show-sheild",
    title: "No-Show Shield",
    tagline: "Stop guessing which appointments will no-show",
    description:
      "No-Show Shield helps single-location service businesses (salons, clinics, studios) cut revenue lost to appointment no-shows. Bookings are imported from a CSV — no calendar integration required — and a transparent heuristic engine scores each one's no-show risk from factors like prior no-show history, lead time, and day/time, with plain-English reasons instead of a black box. Each risk tier gets a genuinely different response: low risk gets a standard SMS reminder, medium risk gets a confirmation-required text that escalates to a call if ignored, and high risk triggers an automated phone call plus a staff flag for manual backup or waitlist fill. Every outcome feeds back into the scoring, so it gets smarter the longer it's used.",
    category: "SaaS Operations",
    year: "2026",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS", "Twilio"],
    liveUrl: "https://no-show-shield.vercel.app/",
  },
  {
    slug: "recall-loop",
    title: "RecallLoop",
    tagline: "Spaced repetition, minus the flashcard busywork",
    description:
      "RecallLoop turns lecture recordings, slides, or notes into a memory system that runs itself. Instead of manually building flashcards, students upload their course material and RecallLoop generates retrieval-practice questions — free-recall and cloze questions that force genuine recall rather than recognition-based trivia. A from-scratch SM-2 spaced-repetition engine reschedules every question based on how well the learner actually knows it, and ranks/balances today's reviews fairly across every course in one queue. It ships with a live, no-sign-up demo pre-loaded with real courses and reviews.",
    category: "EdTech",
    year: "2026",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    liveUrl: "https://recall-loop.vercel.app/",
  },
  {
    slug: "code-review-assistant",
    title: "Code Review Assistant",
    tagline: "Instant, focused AI feedback on any code snippet",
    description:
      "Code Review Assistant gives developers fast, focused feedback on a function, class, or short snippet in any language. Paste in up to 12,000 characters of code and get back three concrete improvements plus one thing you did well — powered by AI (Groq) — in seconds. There's no sign-up and no server-side storage: submitted code is sent to Groq for analysis only, and review history is kept locally in the browser. It also ships with a clean light/dark theme.",
    category: "Developer Tools",
    year: "2026",
    techStack: ["React", "Next.js", "Groq API", "Tailwind CSS"],
    liveUrl: "https://code-reviewer-mu-two.vercel.app/",
  },
];
