import { ArrowRight, Download, Sparkles } from "lucide-react";
import { profile } from "@/content/portfolio";
import { useTypewriter } from "@/hooks/use-portfolio";
import { ParticleField } from "./effects";
import { btnGhost, btnPrimary, SocialLinks } from "./primitives";

export function Hero() {
  const typed = useTypewriter(profile.typingPhrases);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden px-4 pt-28 pb-20 sm:px-6"
    >
      <ParticleField className="absolute inset-0" />

      {/* Floating data chips */}
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <FloatingChip className="top-[22%] right-[8%]" delay="0s" label="SUM(Revenue)" />
        <FloatingChip className="bottom-[22%] right-[16%]" delay="-2s" label="SELECT * FROM insights" />
        <FloatingChip className="top-[14%] right-[34%] hidden xl:flex" delay="-4s" label="df.describe()" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-3xl">
          <p className="reveal is-visible glass mb-8 inline-flex items-center gap-2 rounded-2xl px-4 py-1.5 font-mono text-[11px] text-muted-foreground sm:rounded-full sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Open to opportunities · {profile.status} {profile.title}
          </p>

          <h1 className="font-display text-[clamp(2.1rem,10.5vw,3rem)] leading-[0.95] font-extrabold tracking-tight text-balance sm:text-7xl lg:text-[5.25rem] xl:text-8xl">
            Hi, I'm <br className="hidden sm:block" />
            <span className="text-gradient">Mohammed Shadil PK</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-display text-2xl font-semibold sm:text-3xl">{profile.title}</span>
            <span className="h-6 w-px bg-border" aria-hidden />
            <span className="font-mono text-base text-cyan sm:text-lg" aria-live="polite">
              <span className="sr-only">{profile.typingPhrases.join(", ")}</span>
              <span aria-hidden>
                {typed}
                <span className="animate-blink ml-0.5 inline-block h-5 w-[2px] translate-y-1 bg-cyan" />
              </span>
            </span>
          </div>

          <div className="mt-8 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.intro.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a href="#projects" className={btnPrimary}>
              <Sparkles className="h-4 w-4" />
              Explore My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={profile.resumeUrl} download className={btnGhost}>
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          <SocialLinks className="mt-10" />
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground uppercase sm:flex"
      >
        Scroll
        <span className="relative h-10 w-6 rounded-full border border-border">
          <span className="animate-float-y absolute top-2 left-1/2 h-2 w-1 -translate-x-1/2 rounded-full bg-cyan" />
        </span>
      </a>
    </section>
  );
}

function FloatingChip({ className, label, delay }: { className: string; label: string; delay: string }) {
  return (
    <div
      className={`animate-float-y glass absolute flex items-center gap-2 rounded-xl px-4 py-2.5 font-mono text-xs text-muted-foreground shadow-card ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
      {label}
    </div>
  );
}
