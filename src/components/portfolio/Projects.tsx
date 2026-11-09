import { useRef, type MouseEvent, type ReactNode } from "react";
import { ArrowUpRight, Check, Github, LayoutDashboard } from "lucide-react";
import { projects, type Project } from "@/content/portfolio";
import { cn } from "@/lib/utils";
import { Reveal, SectionHeading } from "./primitives";

export function Projects() {
  const [featured, ...rest] = projects;
  return (
    <section id="projects" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Selected work"
          title={<>Featured <span className="text-gradient">Projects</span></>}
          description="Analytics projects built on real datasets — from data cleaning and modeling to interactive dashboards."
        />

        {featured && <FeaturedProject project={featured} />}

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {rest.map((p, i) => (
            <ProjectCard key={p.number} project={p} delay={i * 120} />
          ))}
        </div>
      </div>
    </section>
  );
}

function useTilt() {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent) => {
    const el = ref.current;
    if (!el || !window.matchMedia("(pointer: fine)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg)`;
    el.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--my", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return { ref, onMouseMove: onMove, onMouseLeave: onLeave };
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap gap-3">
      <LinkButton href={project.liveUrl} primary icon={<ArrowUpRight className="h-4 w-4" />}>
        View Project
      </LinkButton>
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

function FeaturedProject({ project }: { project: Project }) {
  const tilt = useTilt();
  return (
    <Reveal>
      <article className="glass gradient-border group relative overflow-hidden rounded-[2rem] shadow-card">
        <span className="pointer-events-none absolute -top-40 left-1/3 h-80 w-80 rounded-full bg-electric/25 blur-[100px]" />
        <span className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-violet/25 blur-[100px]" />

        <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center">
          {/* Preview */}
          <div
            ref={tilt.ref}
            onMouseMove={tilt.onMouseMove}
            onMouseLeave={tilt.onMouseLeave}
            className="relative order-1 transition-transform duration-300 ease-out will-change-transform lg:order-none"
          >
            <div className="relative overflow-hidden rounded-2xl border border-glass-border shadow-glow">
              <div className="flex items-center gap-1.5 border-b border-border bg-background/80 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-cyan/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-violet/60" />
                <span className="ml-3 font-mono text-[11px] text-muted-foreground">
                  olist_sales_analysis.pbix
                </span>
              </div>
              <img
                src={project.image}
                alt={project.imageAlt}
                width={1600}
                height={1008}
                loading="lazy"
                className="block w-full transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(500px circle at var(--mx,50%) var(--my,50%), color-mix(in oklab, var(--cyan) 18%, transparent), transparent 60%)",
                }}
              />
            </div>
            <div className="glass absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card sm:left-8">
              <LayoutDashboard className="h-5 w-5 text-cyan" />
              <div>
                <p className="font-display text-lg leading-none font-bold">8 pages</p>
                <p className="text-[11px] text-muted-foreground">Interactive dashboard</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="font-display text-6xl leading-none font-extrabold text-gradient">
                {project.number}
              </span>
              <span className="rounded-full border border-violet/40 bg-violet/15 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-foreground uppercase">
                Featured project
              </span>
            </div>
            <h3 className="font-display text-3xl leading-tight font-bold sm:text-4xl">{project.title}</h3>
            <div className="mt-4">
              <Tags project={project} />
            </div>
            <p className="mt-5 leading-relaxed text-muted-foreground">{project.description}</p>

            {project.highlight && (
              <p className="mt-5 rounded-2xl border-l-2 border-cyan bg-cyan/5 px-4 py-3 text-sm text-foreground">
                {project.highlight}
              </p>
            )}

            {project.features && (
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5">
                {project.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Check className="h-4 w-4 shrink-0 text-cyan" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8">
              <ProjectLinks project={project} />
            </div>
          </div>
        </div>
      </article>
    </Reveal>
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
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="font-display text-2xl font-bold">{project.title}</h3>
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
