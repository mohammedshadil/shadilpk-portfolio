import { useEffect, useRef, useState } from "react";

/** Adds `is-visible` to `.reveal` elements inside the container as they scroll into view. */
export function useRevealAll() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Returns the id of the section currently in view. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // At the very bottom, highlight the last section.
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);
  return active;
}

/** Typewriter that cycles through phrases. */
export function useTypewriter(phrases: string[], { type = 70, erase = 35, hold = 1600 } = {}) {
  const [text, setText] = useState("");
  const state = useRef({ i: 0, deleting: false });
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const { i, deleting } = state.current;
      const full = phrases[i % phrases.length];
      setText((prev) => {
        const next = deleting ? full.slice(0, prev.length - 1) : full.slice(0, prev.length + 1);
        let delay = deleting ? erase : type;
        if (!deleting && next === full) {
          state.current.deleting = true;
          delay = hold;
        } else if (deleting && next === "") {
          state.current = { i: i + 1, deleting: false };
          delay = 300;
        }
        timer = setTimeout(tick, delay);
        return next;
      });
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [phrases, type, erase, hold]);
  return text;
}
