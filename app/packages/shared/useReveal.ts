import { useEffect, useRef } from "react";

// Attach to a single element — adds .is-in when it scrolls into view.
export function useReveal<T extends HTMLElement = HTMLDivElement>(options?: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            if (options?.once !== false) io.unobserve(e.target);
          } else if (options?.once === false) {
            e.target.classList.remove("is-in");
          }
        }
      },
      {
        threshold: options?.threshold ?? 0.15,
        rootMargin: options?.rootMargin ?? "0px 0px -60px 0px",
      }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [options?.threshold, options?.rootMargin, options?.once]);

  return ref;
}

// Page-level helper: watch every `.ws-reveal` currently on the page and
// toggle `.is-in` as they enter the viewport. Call once per route.
export function useRevealAll(dep?: unknown) {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const nodes = document.querySelectorAll(".ws-reveal:not(.is-in)");
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [dep]);
}
