import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, MapPin } from "lucide-react";

import { profile } from "@/data/profile";
import { Button } from "@/components/ui/button";
import { ContactLinks } from "@/components/contact-links";
import { Reveal } from "@/components/motion/reveal";

export function HeroSection() {
  return (
    <section className="border-b border-border">
      <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-6">
            <div className="inline-flex items-center gap-1.5 self-start rounded-full border border-border bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
              <MapPin className="size-3.5" aria-hidden="true" />
              {profile.location}
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl">
              {profile.name}
            </h1>

            <p className="max-w-lg text-lg font-medium text-primary">{profile.title}</p>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground">{profile.tagline}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={<Link href="/projects" />}
              >
                View Projects
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-11 px-5"
                nativeButton={false}
                render={<a href={profile.resumeUrl} download />}
              >
                <Download data-icon="inline-start" />
                Download CV
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-sm text-muted-foreground">Reach me on</span>
              <ContactLinks />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl border border-border bg-muted">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              priority
              quality={95}
              sizes="(min-width: 1024px) 400px, 320px"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
