import { Mail, MessageCircle, ArrowUpRight } from "lucide-react";

import { profile } from "@/data/profile";
import { Reveal } from "@/components/motion/reveal";
import { LinkedinIcon } from "@/components/icons";

const cards = [
  {
    label: "Email",
    value: "zaidrajput744@gmail.com",
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: profile.whatsappDisplay,
    href: `https://wa.me/${profile.whatsappNumber}`,
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    value: "/in/zaid-b-76505629b",
    href: profile.linkedinUrl,
    icon: LinkedinIcon,
  },
];

export function ContactSection() {
  return (
    <section id="contact">
      <div className="container-page py-16 sm:py-20">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-medium text-primary">Contact</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Let&apos;s build something great together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              Have a project in mind, or want to talk about full-stack and AI engineering? My inbox, WhatsApp, and
              LinkedIn are all open.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3">
            {cards.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{label}</p>
                  <p className="mt-0.5 truncate text-sm text-muted-foreground">{value}</p>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
