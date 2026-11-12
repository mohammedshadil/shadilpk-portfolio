import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Dark mode" : "Light mode"}
      className={cn(
        "glass group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/50 hover:shadow-glow",
        className,
      )}
    >
      <Sun
        className={cn(
          "absolute h-[18px] w-[18px] text-cyan transition-all duration-500",
          isLight ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
          "group-hover:rotate-45",
        )}
      />
      <Moon
        className={cn(
          "absolute h-[18px] w-[18px] text-cyan transition-all duration-500",
          isLight ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
          "group-hover:-rotate-12",
        )}
      />
    </button>
  );
}
