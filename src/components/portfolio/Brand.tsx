import { useId, type CSSProperties } from "react";
import { profile } from "@/content/portfolio";
import { cn } from "@/lib/utils";

const sizes = {
  sm: { box: "h-9 w-9", text: "text-[10px]", dot: "h-1.5 w-1.5 right-[5px] bottom-[5px]" },
  md: { box: "h-14 w-14", text: "text-base", dot: "h-2 w-2 right-2 bottom-2" },
  lg: { box: "h-20 w-20", text: "text-2xl", dot: "h-2.5 w-2.5 right-2.5 bottom-2.5" },
  xl: { box: "h-32 w-32 sm:h-36 sm:w-36", text: "text-4xl sm:text-[2.6rem]", dot: "h-3.5 w-3.5 right-4 bottom-4" },
} as const;

type Size = keyof typeof sizes;

/** The MSPK monogram tile — stacked "MS / PK" in a gradient-outlined square with a cyan signal dot. */
export function BrandMark({
  size = "md",
  animate = false,
  className,
}: {
  size?: Size;
  animate?: boolean;
  className?: string;
}) {
  const gid = `mspk-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const s = sizes[size];
  const letters = profile.logo.replace(".", "").split("");
  const rows = [letters.slice(0, 2), letters.slice(2)];

  return (
    <span aria-hidden className={cn("relative inline-grid shrink-0 place-items-center", s.box, className)}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: "var(--cyan)" }} />
            <stop offset="0.5" style={{ stopColor: "var(--electric)" }} />
            <stop offset="1" style={{ stopColor: "var(--violet)" }} />
          </linearGradient>
        </defs>
        <rect x="1.5" y="1.5" width="61" height="61" rx="17" className="fill-background/70" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="17"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth={size === "sm" ? 3 : 2}
          pathLength={1}
          className={animate ? "brand-draw" : undefined}
        />
      </svg>
      <span
        className={cn(
          "font-display relative flex flex-col items-center leading-[0.86] font-extrabold tracking-tight text-foreground",
          s.text,
        )}
      >
        {rows.map((row, r) => (
          <span key={r} className="flex overflow-hidden">
            {row.map((ch, i) => (
              <span
                key={i}
                className={cn(animate && "brand-letter", r === 1 && "text-gradient")}
                style={{ "--d": `${350 + (r * 2 + i) * 110}ms` } as CSSProperties}
              >
                {ch}
              </span>
            ))}
          </span>
        ))}
      </span>
      <span
        className={cn("absolute rounded-full bg-cyan shadow-glow", s.dot, animate && "brand-pop")}
        style={{ "--d": "1000ms" } as CSSProperties}
      />
    </span>
  );
}

/** "MSPK." wordmark in the display face with the cyan full stop. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display font-extrabold tracking-tight", className)}>
      {profile.logo.replace(".", "")}
      <span className="text-cyan">.</span>
    </span>
  );
}

/** Mark + wordmark lockup used in the nav and footer. */
export function Logo({
  size = "sm",
  className,
  wordmarkClassName,
}: {
  size?: Size;
  className?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={cn("group inline-flex items-center gap-3", className)}>
      <BrandMark
        size={size}
        className="transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105"
      />
      <Wordmark className={cn("text-2xl", wordmarkClassName)} />
    </span>
  );
}
