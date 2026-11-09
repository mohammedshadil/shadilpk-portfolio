import {
  Award,
  BookOpen,
  Database,
  ExternalLink,
  GraduationCap,
  LineChart,
  PieChart,
  Plus,
  Sparkle,
  Wrench,
} from "lucide-react";
import {
  certifications,
  education,
  learningFocus,
  learningThroughProjects,
} from "@/content/portfolio";
import { Reveal, SectionHeading } from "./primitives";

const focusIcons = [Database, PieChart, LineChart];
const projIcons = [Sparkle, LineChart, Wrench, BookOpen];

export function LearningThroughProjects() {
  return (
    <section id="experience" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title={<>Learning Through <span className="text-gradient">Projects</span></>}
          description="As a fresher, my experience comes from building — practical, hands-on analytics work on real datasets."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {learningThroughProjects.map((item, i) => {
            const Icon = projIcons[i % projIcons.length]!;
            return (
              <Reveal
                key={item.title}
                delay={i * 90}
                className="glass group relative overflow-hidden rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-cyan/40"
              >
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                <Icon className="mt-6 h-7 w-7 text-cyan transition-transform duration-500 group-hover:-rotate-12" />
                <h3 className="font-display mt-5 text-lg leading-snug font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-brand transition-all duration-500 group-hover:w-full" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Education"
          title={<>Education & <span className="text-gradient">Learning</span></>}
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          {/* Timeline */}
          <ol className="relative space-y-8 border-l border-border pl-8 sm:pl-10">
            <span aria-hidden className="absolute top-0 -left-px h-full w-px bg-gradient-to-b from-cyan via-electric to-violet opacity-70" />
            {education.map((e, i) => (
              <Reveal key={i} as="li" delay={i * 100} className="relative">
                <span className="absolute top-6 -left-[calc(2rem+9px)] grid h-[18px] w-[18px] place-items-center rounded-full bg-background ring-2 ring-cyan sm:-left-[calc(2.5rem+9px)]">
                  <span className="h-2 w-2 rounded-full bg-cyan" />
                </span>
                <div className="glass rounded-3xl p-7 transition-all duration-500 hover:shadow-glow">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1 font-mono text-xs text-cyan">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {e.year}
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-2xl font-bold">{e.qualification}</h3>
                  <p className="mt-1 text-muted-foreground">{e.institution}</p>
                  {e.coursework.length > 0 && (
                    <>
                      <p className="mt-6 font-mono text-xs tracking-widest text-muted-foreground uppercase">
                        Relevant coursework
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {e.coursework.map((c, j) => (
                          <li key={j} className="rounded-full border border-border bg-background/50 px-3 py-1 text-sm">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Continuous learning */}
          <Reveal delay={150} className="glass gradient-border relative overflow-hidden rounded-3xl p-7">
            <span className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-violet/25 blur-3xl" />
            <p className="font-mono text-xs tracking-widest text-cyan uppercase">Always learning</p>
            <h3 className="font-display mt-3 text-2xl font-bold">Continuous Learning</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Areas I'm actively growing in, one dataset at a time.
            </p>
            <ul className="mt-6 space-y-4">
              {learningFocus.map((f, i) => {
                const Icon = focusIcons[i % focusIcons.length]!;
                return (
                  <li key={f.title} className="flex gap-4 rounded-2xl border border-border bg-background/40 p-4 transition-colors hover:border-cyan/40">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent">
                      <Icon className="h-5 w-5 text-cyan" />
                    </span>
                    <div>
                      <p className="font-semibold">{f.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="relative px-4 py-28 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Credentials"
          title={<><span className="text-gradient">Certifications</span></>}
          description="Courses and certifications that support my journey in data analytics."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((c, i) => (
            <Reveal
              key={i}
              delay={i * 90}
              as="article"
              className="glass gradient-border group flex flex-col rounded-3xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-glow"
            >
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand shadow-glow transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Award className="h-6 w-6 text-primary-foreground" />
              </span>
              <h3 className="font-display mt-6 text-lg font-bold">{c.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">{c.date}</p>
              <div className="mt-6 flex-1" />
              {c.credentialUrl ? (
                <a
                  href={c.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan hover:underline"
                >
                  View credential <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                  Credential URL <ExternalLink className="h-3.5 w-3.5" />
                </span>
              )}
            </Reveal>
          ))}
          <Reveal
            delay={certifications.length * 90}
            className="flex min-h-56 flex-col items-center justify-center rounded-3xl border border-dashed border-border p-6 text-center text-muted-foreground"
          >
            <Plus className="h-8 w-8 text-cyan/70" />
            <p className="mt-3 text-sm">More certifications on the way</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
