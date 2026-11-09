import { BrainCircuit, FolderKanban, Heart, Layers } from "lucide-react";
import { profile } from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

const stats = [
  { value: "03", label: "Featured Projects", icon: FolderKanban },
  { value: "Multi", label: "Analytical Skills", icon: Layers },
  { value: "Always", label: "Continuous Learning", icon: BrainCircuit },
  { value: "Data", label: "Passion for Data", icon: Heart },
];

export function About() {
  return (
    <section id="about" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="About" title={<>A Little <span className="text-gradient">About Me</span></>} />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Profile card */}
          <Reveal className="glass gradient-border relative overflow-hidden rounded-3xl p-8 shadow-card">
            <div className="flex items-center gap-5">
              <div className="relative grid h-20 w-20 shrink-0 place-items-center rounded-2xl bg-brand">
                <span className="font-display flex flex-col items-center text-xl leading-[0.9] font-extrabold text-primary-foreground">
                  <span>MS</span>
                  <span>PK</span>
                </span>
                <span className="absolute -inset-1 -z-10 rounded-2xl bg-brand opacity-50 blur-lg" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold">{profile.name}</h3>
                <p className="text-sm text-muted-foreground">{profile.title}</p>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-0.5 font-mono text-[11px] tracking-wider text-cyan uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                  {profile.status}
                </span>
              </div>
            </div>

            <DataIllustration />

            <dl className="grid grid-cols-3 gap-3 font-mono text-[11px]">
              {["Power BI", "SQL", "Python"].map((t) => (
                <div key={t} className="rounded-xl border border-border bg-background/40 px-3 py-2 text-center">
                  <dt className="sr-only">Tool</dt>
                  <dd className="text-muted-foreground">{t}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <div className="flex flex-col gap-8">
            <Reveal delay={100} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl text-foreground sm:text-2xl sm:leading-snug" : ""}>
                  {p}
                </p>
              ))}
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label, icon: Icon }, i) => (
                <Reveal
                  key={label}
                  delay={150 + i * 80}
                  className="glass group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-glow"
                >
                  <Icon className="mb-4 h-5 w-5 text-cyan transition-transform group-hover:scale-110" />
                  <p className="font-display text-3xl font-bold text-gradient">{value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Small animated analytics illustration (pure SVG/CSS). */
function DataIllustration() {
  const bars = [0.45, 0.7, 0.55, 0.9, 0.65, 0.8, 0.5];
  return (
    <div
      aria-hidden
      className="relative my-8 overflow-hidden rounded-2xl border border-border bg-background/50 p-5"
    >
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
        <span>insights.pbix</span>
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-cyan/70" />
          <span className="h-2 w-2 rounded-full bg-electric/70" />
          <span className="h-2 w-2 rounded-full bg-violet/70" />
        </span>
      </div>
      <div className="relative flex h-32 items-end gap-2">
        {bars.map((h, i) => (
          <span
            key={i}
            className="animate-bar flex-1 rounded-t-md bg-brand opacity-80"
            style={{ height: `${h * 100}%`, animationDelay: `${i * 0.25}s` }}
          />
        ))}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline
            points="0,70 16,45 32,58 48,20 64,40 80,25 100,48"
            fill="none"
            stroke="var(--cyan)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["KPI", "Trend", "Insight"].map((k, i) => (
          <div key={k} className="rounded-lg bg-accent/60 px-2 py-2">
            <div className="h-1.5 w-8 rounded-full bg-muted-foreground/30" />
            <div
              className="mt-2 h-2 rounded-full bg-brand"
              style={{ width: `${55 + i * 15}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
