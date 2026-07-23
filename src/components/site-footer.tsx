import Link from "next/link";

import { profile } from "@/data/profile";
import { ContactLinks } from "@/components/contact-links";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="container-page flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-foreground">{profile.name}</p>
          <p className="text-sm text-muted-foreground">{profile.title}</p>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground" aria-label="Footer">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link href="/projects" className="transition-colors hover:text-foreground">
            Projects
          </Link>
          <Link href="/resume" className="transition-colors hover:text-foreground">
            Resume
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <ContactLinks />
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. All rights reserved.
        </p>
        <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
      </div>
    </footer>
  );
}
