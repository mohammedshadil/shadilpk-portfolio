import type { CSSProperties, ReactNode } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { contact } from "@/content/portfolio";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  return (
    <Tag
      className={cn("reveal", className)}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={cn("mb-14 max-w-2xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-cyan uppercase",
        )}
      >
        <span className="h-px w-8 bg-brand" />
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}

export const btnPrimary =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-brand px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-glow transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow-violet focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

export const btnGhost =
  "glass inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none";

const strip = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export const socials = [
  { label: "LinkedIn", handle: strip(contact.linkedin), href: contact.linkedin, icon: Linkedin },
  { label: "GitHub", handle: strip(contact.github), href: contact.github, icon: Github },
  { label: "Email", handle: contact.email, href: `mailto:${contact.email}`, icon: Mail },
];

/** Round icon buttons with a gradient fill and a label tooltip on hover/focus. */
export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label} className="group/social relative">
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            aria-label={label}
            className="glass relative grid h-11 w-11 place-items-center overflow-hidden rounded-full text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:text-primary-foreground hover:shadow-glow focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <span className="absolute inset-0 scale-0 rounded-full bg-brand transition-transform duration-300 group-hover/social:scale-100" />
            <Icon className="relative h-[18px] w-[18px]" />
          </a>
          <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 rounded-md border border-border bg-popover px-2 py-1 font-mono text-[10px] tracking-wider whitespace-nowrap text-popover-foreground uppercase opacity-0 transition-all duration-200 group-hover/social:translate-y-0 group-hover/social:opacity-100 group-focus-within/social:translate-y-0 group-focus-within/social:opacity-100">
            {label}
          </span>
        </li>
      ))}
    </ul>
  );
}
