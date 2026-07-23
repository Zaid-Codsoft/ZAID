import { Briefcase } from "lucide-react";

import { experience } from "@/data/experience";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-border">
      <div className="container-page py-16 sm:py-20">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium text-primary">Experience</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Where I&apos;ve made an impact
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="flex flex-col gap-6">
          {experience.map((entry) => (
            <RevealItem key={`${entry.company}-${entry.role}`}>
              <div className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-[minmax(0,220px)_1fr] sm:gap-6">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Briefcase className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-semibold text-foreground">{entry.role}</p>
                    <p className="text-sm text-muted-foreground">{entry.company}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {entry.start} – {entry.end}
                    </p>
                    <p className="text-xs text-muted-foreground">{entry.location}</p>
                  </div>
                </div>

                <ul className="flex flex-col gap-2 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  {entry.bullets.map((bullet, index) => (
                    <li key={index} className="relative pl-4">
                      <span className="absolute left-0 top-2 size-1 rounded-full bg-muted-foreground/60" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
