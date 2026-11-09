import { BarChart3, Code2, Palette, Table2 } from "lucide-react";
import { skillGroups, type SkillGroup } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

const icons: Record<SkillGroup["icon"], typeof BarChart3> = {
  chart: BarChart3,
  code: Code2,
  analysis: Table2,
  design: Palette,
};

export function Skills() {
  const all = skillGroups.flatMap((g) => g.skills);
  return (
    <section id="skills" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Toolkit"
          title={<>Technical <span className="text-gradient">Skills</span></>}
          description="The tools and techniques I use to clean, analyze, model and visualize data."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const Icon = icons[g.icon];
            return (
              <Reveal
                key={g.title}
                delay={i * 90}
                as="article"
                className="glass gradient-border group relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
              >
                <span className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-electric/0 blur-3xl transition-colors duration-700 group-hover:bg-electric/25" />
                <div className="relative flex items-start justify-between">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-accent ring-1 ring-cyan/25 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-cyan" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")} / {String(skillGroups.length).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display relative mt-6 text-2xl font-bold">{g.title}</h3>
                <p className="relative mt-2 text-sm text-muted-foreground">{g.blurb}</p>
                <ul className="relative mt-6 flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border bg-background/50 px-3.5 py-1.5 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:text-cyan"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative mt-20 overflow-hidden border-y border-border py-5" aria-hidden>
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...all, ...all].map((s, i) => (
            <span key={i} className="font-display flex items-center gap-10 text-xl font-semibold text-muted-foreground/60">
              {s}
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
