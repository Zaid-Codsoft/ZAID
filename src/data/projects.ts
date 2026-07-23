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
];
