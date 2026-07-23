import { Mail, MessageCircle } from "lucide-react";
import type { ComponentType, SVGProps } from "react";

import { cn } from "@/lib/utils";
import { profile } from "@/data/profile";
import { LinkedinIcon } from "@/components/icons";

export interface ContactLink {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
}

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${profile.whatsappNumber}`,
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    href: profile.linkedinUrl,
    icon: LinkedinIcon,
  },
];

interface ContactLinksProps {
  className?: string;
  iconClassName?: string;
  variant?: "icon" | "labeled";
}

export function ContactLinks({ className, iconClassName, variant = "icon" }: ContactLinksProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {contactLinks.map(({ label, href, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className={cn(
            "inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            variant === "icon" ? "w-9" : "px-3 text-sm font-medium",
            iconClassName
          )}
        >
          <Icon className="size-4" aria-hidden="true" />
          {variant === "labeled" && label}
        </a>
      ))}
    </div>
  );
}
