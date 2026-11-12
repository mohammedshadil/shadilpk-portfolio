import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { footer, profile } from "@/content/portfolio";
import { BrandMark } from "./Brand";

/** Data-inspired particle network drawn on a canvas. Lightweight and pauses offscreen. */
export function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const styles = getComputedStyle(document.documentElement);
    const cyan = styles.getPropertyValue("--cyan").trim() || "cyan";
    const violet = styles.getPropertyValue("--violet").trim() || "violet";

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string };
    let pts: P[] = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(28, (w * h) / 22000)));
      pts = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
        c: i % 3 === 0 ? violet : cyan,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const max = 130;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i]!;
        if (!reduce) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j]!;
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < max) {
            ctx.globalAlpha = (1 - d / max) * 0.22;
            ctx.strokeStyle = p.c;
            ctx.lineWidth = 0.6;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 160) {
          ctx.globalAlpha = (1 - md / 160) * 0.45;
          ctx.strokeStyle = cyan;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.85;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (running && !reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const io = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const was = running;
      running = entry.isIntersecting;
      if (running && !was && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className={cn("h-full w-full", className)} />;
}

/** Fixed ambient background: gradient orbs + grid. */
export function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      <div className="animate-float-slow absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-electric/20 blur-[120px]" />
      <div
        className="animate-float-slow absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-violet/20 blur-[120px]"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="animate-float-slow absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] rounded-full bg-cyan/10 blur-[120px]"
        style={{ animationDelay: "-12s" }}
      />
      <div className="grid-overlay absolute inset-0" />
    </div>
  );
}

/** Subtle ring cursor that trails the pointer on fine-pointer devices. */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let hover = false;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target as HTMLElement | null;
      hover = !!t?.closest("a, button, [role=button], input, textarea, label");
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) {
        const s = hover ? 1.8 : 1;
        ring.current.style.transform = `translate3d(${rx - 16}px, ${ry - 16}px, 0) scale(${s})`;
        ring.current.style.opacity = hover ? "0.9" : "0.55";
      }
      if (dot.current) dot.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] h-8 w-8 rounded-full border border-cyan/70 transition-[opacity,scale] duration-200"
        style={{ mixBlendMode: "screen" }}
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[100] h-1.5 w-1.5 rounded-full bg-cyan"
      />
    </>
  );
}

export function Loader() {
  const [hidden, setHidden] = useState(false);
  const [gone, setGone] = useState(false);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduce ? 300 : 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / total);
      setPct(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const t1 = setTimeout(() => setHidden(true), total + 350);
    const t2 = setTimeout(() => setGone(true), total + 1150);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  if (gone) return null;
  return (
    <div
      aria-hidden
      className={cn(
        "fixed inset-0 z-[200] grid place-items-center overflow-hidden bg-background transition-[opacity,filter] duration-700",
        hidden && "pointer-events-none opacity-0 blur-sm",
      )}
    >
      <div className="grid-overlay absolute inset-0 opacity-60" />
      <div
        className={cn(
          "relative flex flex-col items-center gap-8 transition-transform duration-700",
          hidden && "scale-110",
        )}
      >
        <div className="relative grid place-items-center">
          <span className="animate-spin-slow absolute h-52 w-52 rounded-full border border-dashed border-cyan/25 sm:h-60 sm:w-60" />
          <span
            className="animate-spin-slow absolute h-40 w-40 rounded-full border border-violet/30 sm:h-48 sm:w-48"
            style={{ animationDirection: "reverse", animationDuration: "14s" }}
          />
          <span className="absolute h-32 w-32 rounded-full bg-brand opacity-25 blur-3xl" />
          <BrandMark size="xl" animate />
        </div>
        <div className="flex flex-col items-center gap-3">
          <p className="brand-fade font-display text-sm tracking-[0.3em] text-muted-foreground uppercase" style={{ "--d": "700ms" } as CSSProperties}>
            {profile.name}
          </p>
          <div className="h-px w-48 overflow-hidden rounded-full bg-border">
            <div className="h-full origin-left bg-brand" style={{ transform: `scaleX(${pct / 100})` }} />
          </div>
          <p className="font-mono text-[11px] tracking-widest text-cyan uppercase tabular-nums">
            {footer.loaderCaption} · {String(pct).padStart(3, "0")}%
          </p>
        </div>
      </div>
    </div>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={cn(
        "glass fixed right-5 bottom-5 z-50 grid h-12 w-12 place-items-center rounded-full text-foreground shadow-glow transition-all duration-300 hover:-translate-y-1 hover:text-cyan sm:right-8 sm:bottom-8",
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
