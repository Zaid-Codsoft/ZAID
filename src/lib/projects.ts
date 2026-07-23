import { existsSync, readFileSync, readdirSync } from "node:fs";
import { extname, join } from "node:path";
import { imageSize } from "image-size";

import { projects, type ProjectData } from "@/data/projects";

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface Project extends ProjectData {
  images: ProjectImage[];
  coverImage: ProjectImage | null;
}

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif"]);
// Fallback used only if a file's real dimensions can't be read.
const FALLBACK_ASPECT = { width: 1366, height: 768 };

function extractNumber(filename: string): number {
  const match = filename.match(/(\d+)/);
  return match ? parseInt(match[0], 10) : Number.MAX_SAFE_INTEGER;
}

/**
 * Reads `public/projects/<slug>/` on disk (populated at build/dev time by
 * `scripts/sync-project-images.mjs` from the top-level `Projects/` folder)
 * and returns each image's public URL plus its *real* pixel dimensions, so
 * the UI can render screenshots at their native aspect ratio instead of
 * cropping/stretching them into a fixed box (which is what causes blurry,
 * "torn" looking pixels).
 */
function getProjectImages(slug: string): ProjectImage[] {
  const dir = join(process.cwd(), "public", "projects", slug);
  if (!existsSync(dir)) return [];

  return readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && IMAGE_EXTENSIONS.has(extname(entry.name).toLowerCase()))
    .map((entry) => entry.name)
    .sort((a, b) => extractNumber(a) - extractNumber(b) || a.localeCompare(b))
    .map((name) => {
      let width = FALLBACK_ASPECT.width;
      let height = FALLBACK_ASPECT.height;
      try {
        const dimensions = imageSize(readFileSync(join(dir, name)));
        width = dimensions.width;
        height = dimensions.height;
      } catch {
        // Keep fallback aspect ratio if the file can't be read/decoded.
      }
      return { src: `/projects/${slug}/${name}`, width, height };
    });
}

function toProject(data: ProjectData): Project {
  const images = getProjectImages(data.slug);
  return {
    ...data,
    images,
    coverImage: images[0] ?? null,
  };
}

export function getAllProjects(): Project[] {
  return projects.map(toProject);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  const data = projects.find((project) => project.slug === slug);
  return data ? toProject(data) : undefined;
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
