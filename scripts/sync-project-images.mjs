/**
 * Syncs project screenshots from the top-level `Projects/` folder into
 * `public/projects/` so Next.js can serve and optimize them.
 *
 * Workflow for adding a new project:
 *   1. Create a new folder under `Projects/`, e.g. `Projects/MyNewApp/`.
 *   2. Drop up to 10 images inside it (png/jpg/jpeg/webp), named so they sort
 *      the way you want (e.g. "Image 1.png", "Image 2.png", ...).
 *   3. Add a matching entry to `src/data/projects.ts` (slug must match the
 *      folder name, slugified — see `slugify()` below).
 *   4. Run `npm run dev` or `npm run build` — this script runs automatically
 *      and copies the images into `public/projects/<slug>/`.
 *
 * This script mirrors the source folder: images removed from `Projects/`
 * are also removed from `public/projects/`.
 */
import { existsSync, mkdirSync, readdirSync, copyFileSync, rmSync } from "node:fs";
import { join, extname } from "node:path";

const ROOT = process.cwd();
const SRC_DIR = join(ROOT, "Projects");
const DEST_DIR = join(ROOT, "public", "projects");

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);
const MAX_IMAGES_PER_PROJECT = 10;

/** Keep in sync with `slugify()` in `src/lib/projects.ts`. */
function slugify(name) {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, "-")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "");
}

function extractNumber(filename) {
  const match = filename.match(/(\d+)/);
  return match ? parseInt(match[0], 10) : Number.MAX_SAFE_INTEGER;
}

function main() {
  if (!existsSync(SRC_DIR)) {
    console.warn(`[sync-project-images] No "Projects" folder found at ${SRC_DIR}, skipping.`);
    return;
  }

  mkdirSync(DEST_DIR, { recursive: true });

  const sourceFolders = readdirSync(SRC_DIR, { withFileTypes: true }).filter((e) => e.isDirectory());

  const validSlugs = new Set();
  let totalCopied = 0;

  for (const folder of sourceFolders) {
    const slug = slugify(folder.name);
    if (!slug) continue;
    validSlugs.add(slug);

    const srcFolderPath = join(SRC_DIR, folder.name);
    const destFolderPath = join(DEST_DIR, slug);
    mkdirSync(destFolderPath, { recursive: true });

    const images = readdirSync(srcFolderPath, { withFileTypes: true })
      .filter((e) => e.isFile() && IMAGE_EXTENSIONS.has(extname(e.name).toLowerCase()))
      .map((e) => e.name)
      .sort((a, b) => extractNumber(a) - extractNumber(b) || a.localeCompare(b))
      .slice(0, MAX_IMAGES_PER_PROJECT);

    const validFileNames = new Set();

    images.forEach((fileName, index) => {
      const ext = extname(fileName).toLowerCase();
      const destFileName = `${String(index + 1).padStart(2, "0")}${ext}`;
      validFileNames.add(destFileName);
      copyFileSync(join(srcFolderPath, fileName), join(destFolderPath, destFileName));
      totalCopied += 1;
    });

    // Remove stale files that no longer correspond to a source image.
    if (existsSync(destFolderPath)) {
      for (const existing of readdirSync(destFolderPath)) {
        if (!validFileNames.has(existing)) {
          rmSync(join(destFolderPath, existing), { force: true });
        }
      }
    }
  }

  // Remove stale project folders that no longer exist in the source.
  if (existsSync(DEST_DIR)) {
    for (const existing of readdirSync(DEST_DIR, { withFileTypes: true })) {
      if (existing.isDirectory() && !validSlugs.has(existing.name)) {
        rmSync(join(DEST_DIR, existing.name), { recursive: true, force: true });
      }
    }
  }

  console.log(
    `[sync-project-images] Synced ${totalCopied} image(s) across ${validSlugs.size} project folder(s) -> public/projects/`
  );
}

main();
