import { describe, expect, it } from "vitest";
import { applyTheme, THEME_STORAGE_KEY } from "@/hooks/use-theme";

describe("theme switch", () => {
  it("switching to light mode is remembered and applied to the page", () => {
    applyTheme("light");
    expect(document.documentElement.classList.contains("light")).toBe(true);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
  });

  it("switching back to dark mode removes light mode", () => {
    applyTheme("dark");
    expect(document.documentElement.classList.contains("light")).toBe(false);
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
  });
});
