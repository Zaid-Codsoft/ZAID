import { skillGroups } from "@/data/skills";
import { Badge } from "@/components/ui/badge";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-border bg-muted/30">
      <div className="container-page py-16 sm:py-20">
        <Reveal>
          <div className="mb-10 max-w-2xl">
            <p className="text-sm font-medium text-primary">Skills</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Tools and technologies I work with
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <RevealItem key={group.category}>
              <div className="h-full rounded-xl border border-border bg-card p-5">
                <h3 className="font-heading text-sm font-semibold text-foreground">{group.category}</h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Badge key={item} variant="secondary" className="font-normal">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
