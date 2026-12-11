import type Lenis from "lenis";

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export function getLenis() {
  return lenis;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerHeight = document
    .querySelector("header")
    ?.getBoundingClientRect().height ?? 88;
  const offset = -(headerHeight + 12);
  if (lenis) {
    lenis.scrollTo(el, { offset, duration: 1.6 });
  } else {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const top = window.scrollY + el.getBoundingClientRect().top + offset;
    window.scrollTo({ top, behavior: reduceMotion ? "instant" : "smooth" });
  }
}
