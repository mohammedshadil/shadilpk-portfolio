import type { ReactNode } from "react";
import { Github } from "lucide-react";
import { projects, type Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";

export function Projects() {
  return (
    <section id="projects" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title={<>Featured <span className="text-gradient">Projects</span></>}
          description="Analytics projects built on real datasets — from data cleaning and modeling to interactive dashboards."
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <ProjectCard key={p.number} project={p} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      <LinkButton href={project.githubUrl} icon={<Github className="h-4 w-4" />}>
        GitHub
      </LinkButton>
    </div>
  );
}

function LinkButton({
  href,
  primary,
  icon,
  children,
}: {
  href: string;
  primary?: boolean;
  icon: ReactNode;
  children: ReactNode;
}) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300";
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title="Link coming soon"
        className={cn(base, "cursor-not-allowed border border-dashed border-border text-muted-foreground")}
      >
        {icon}
        {children}
        <span className="font-mono text-[10px] tracking-wider uppercase opacity-70">soon</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        base,
        primary
          ? "bg-brand text-primary-foreground shadow-glow hover:-translate-y-0.5"
          : "glass text-foreground hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan",
      )}
    >
      {icon}
      {children}
    </a>
  );
}

function Tags({ project }: { project: Project }) {
  if (project.tools.length === 0) {
    return (
      <ul className="flex flex-wrap gap-2">
        <li className="rounded-full border border-dashed border-border px-3 py-1 font-mono text-xs text-muted-foreground">
          {project.toolsPlaceholder ?? "Tech stack coming soon"}
        </li>
      </ul>
    );
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {project.tools.map((t) => (
        <li
          key={t}
          className="rounded-full border border-cyan/25 bg-cyan/10 px-3 py-1 font-mono text-xs text-cyan"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <Reveal delay={delay} as="article" className="h-full">
      <div className="glass gradient-border group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] transition-all duration-500 hover:-translate-y-2 hover:shadow-glow">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1600}
            height={1008}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
          <span className="glass font-display absolute top-4 left-4 rounded-2xl px-4 py-1.5 text-3xl font-extrabold text-foreground shadow-card">
            {project.number}
          </span>
          {project.featured && (
            <span className="glass absolute top-4 right-4 rounded-full border border-violet/40 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-foreground uppercase">
              Featured
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-xl leading-snug font-bold">{project.title}</h3>
          <div className="mt-4">
            <Tags project={project} />
          </div>
          <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{project.description}</p>
          <div className="mt-6">
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
