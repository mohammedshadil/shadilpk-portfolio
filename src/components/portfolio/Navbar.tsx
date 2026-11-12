import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/content/portfolio";
import { useActiveSection } from "@/hooks/use-portfolio";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./ThemeToggle";

const ids = navLinks.map((l) => l.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-3 transition-all duration-500",
          scrolled ? "glass shadow-card" : "border border-transparent",
        )}
      >
        <a
          href="#home"
          className="font-display text-2xl font-extrabold tracking-tight"
          aria-label="Back to top"
        >
          {profile.logo.replace(".", "")}
          <span className="text-cyan">.</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                className={cn(
                  "nav-link text-sm font-medium transition-colors",
                  active === l.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === l.id && (
                  <span className="absolute inset-0 -z-10 rounded-full bg-accent ring-1 ring-cyan/30" />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-full bg-brand px-5 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Hire me
          </a>

          <button
            type="button"
            className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 -z-10 bg-background/95 backdrop-blur-xl transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <ul className="flex h-full flex-col items-center justify-center gap-2">
          {navLinks.map((l, i) => (
            <li
              key={l.id}
              className={cn(
                "transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
            >
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  "menu-link font-display text-3xl font-bold sm:text-4xl",
                  active === l.id
                    ? "text-gradient"
                    : "menu-link-idle text-muted-foreground",
                )}
              >
                <span className="menu-link-sheen" aria-hidden="true" />
                <span className="menu-link-index font-mono text-xs font-medium text-muted-foreground/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{l.label}</span>
                <ArrowUpRight className="menu-link-arrow h-5 w-5" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
