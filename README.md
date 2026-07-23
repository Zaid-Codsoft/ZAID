# Zaid Basharat — Personal Website

A personal portfolio site for Zaid Basharat, built with Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion. There is no database — all content (profile, experience, skills, projects) lives in code under `src/data/`, and project screenshots live on disk under `Projects/`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

- `/` — Hero, about, skills, experience, featured projects, contact.
- `/projects` — Searchable/filterable grid of all projects.
- `/projects/[slug]` — Project detail page with an image gallery (up to 10 images) + lightbox.
- `/resume` — Inline resume viewer + download button.

## Editing your info

- `src/data/profile.ts` — name, title, summary, email, WhatsApp, LinkedIn, resume file.
- `src/data/experience.ts` — work experience timeline.
- `src/data/skills.ts` — skill groups/badges.
- `src/data/projects.ts` — project metadata (title, description, tech stack, links).

## Adding a new project

1. Create a folder under `Projects/`, e.g. `Projects/MyNewApp/`.
2. Drop up to 10 screenshots inside it (`.png`, `.jpg`, `.jpeg`, `.webp`). Name them so they sort in the order you want (e.g. `Image 1.png`, `Image 2.png`, ...).
3. Add a matching entry to `src/data/projects.ts`. The `slug` must be the slugified folder name:
   - `AjaiaDocs` → `ajaia-docs`
   - `AutoChase` → `auto-chase`
   - `My New App` → `my-new-app`
4. Run `npm run dev` or `npm run build` — `scripts/sync-project-images.mjs` runs automatically and copies your images into `public/projects/<slug>/` so Next.js can serve and optimize them. You can also run it manually with `npm run sync:projects`.

Removing a folder from `Projects/` (or removing images from it) automatically removes the corresponding files from `public/projects/` next time the sync script runs.

## Replacing the resume / profile photo

- Resume PDF: `public/cv/Zaid-Basharat-Resume.pdf` (linked from `src/data/profile.ts` as `resumeUrl`).
- Profile photo: `public/images/zaid-basharat.jpg` (linked from `src/data/profile.ts` as `avatar`).

Just overwrite these files (keep the same names) or update the paths in `src/data/profile.ts`.

## Tech stack

- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- shadcn/ui (Base UI primitives)
- Framer Motion (subtle fade/slide reveals)
- Lucide icons
