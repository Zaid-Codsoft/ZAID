import type { ReactNode } from "react";

import { Reveal } from "@/components/motion/reveal";

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return (
    <div className="border-b border-border">
      <div className="container-page flex flex-col gap-6 py-12 sm:py-16 sm:flex-row sm:items-end sm:justify-between">
        <Reveal>
          <div className="max-w-2xl">
            {eyebrow && <p className="text-sm font-medium text-primary">{eyebrow}</p>}
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
            {description && <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>}
          </div>
        </Reveal>
        {actions && <Reveal delay={0.06}>{actions}</Reveal>}
      </div>
    </div>
  );
}
