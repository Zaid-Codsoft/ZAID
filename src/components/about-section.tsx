import { GraduationCap } from "lucide-react";

import { profile, education } from "@/data/profile";
import { Reveal } from "@/components/motion/reveal";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-border">
      <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16">
        <Reveal>
          <div>
            <p className="text-sm font-medium text-primary">About</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Turning complex problems into simple, reliable software.
            </h2>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="flex flex-col gap-6">
            <p className="text-base leading-relaxed text-muted-foreground">{profile.summary}</p>

            <div className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 p-4">
              <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-background text-primary ring-1 ring-border">
                <GraduationCap className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{education[0].degree}</p>
                <p className="text-sm text-muted-foreground">{education[0].school}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
