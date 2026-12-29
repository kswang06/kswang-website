"use client";

import { useEffect, useRef, type ReactNode } from "react";

export default function ComicStack({ children, className }: { children: ReactNode; className: string }) {
  const book = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = book.current;
    const header = stack?.closest("[data-portfolio-root]")?.querySelector("header");
    if (!stack || !header || !CSS.supports("timeline-scope", "--comic-turn") ||
      !CSS.supports("animation-timeline", "view()") ||
      !CSS.supports("animation-range", "exit 0% exit 100%")) return;

    const pages = Array.from(stack.querySelectorAll<HTMLElement>("[data-comic-page]:has([data-comic-turn])"));
    const sheets = pages.map((page) => page.querySelector<HTMLElement>("[data-comic-sheet]")!);
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const initialHash = location.hash;
    let initialTarget = motion.matches ? document.getElementById(initialHash.slice(1)) : null;
    let frame = 0;
    let disposed = false;

    function releaseInitialTarget() {
      initialTarget = null;
    }

    function measure() {
      if (!stack || !header) return;
      stack.toggleAttribute("data-comic-stacked", motion.matches);
      if (!motion.matches) return;

      const headerHeight = Math.ceil(header.getBoundingClientRect().height);
      stack.style.setProperty("--portfolio-header-height", `${headerHeight}px`);
      const viewport = Math.max(1, window.innerHeight - headerHeight);
      const heights = sheets.map((sheet) => sheet.offsetHeight);

      pages.forEach((page, index) => {
        const readDistance = Math.max(0, heights[index] - viewport);
        const visibleSheet = Math.min(heights[index], viewport);
        const turnDistance = Math.round(visibleSheet * 0.58);
        page.style.setProperty("--comic-read-distance", `${readDistance}px`);
        page.style.setProperty("--comic-turn-distance", `${turnDistance}px`);
        page.style.setProperty("--comic-overlap", `${visibleSheet - turnDistance}px`);
      });

      // Fragment navigation can precede hydration and the first font/layout pass.
      if (location.hash === initialHash) {
        initialTarget?.scrollIntoView({ block: "start", behavior: "instant" });
      }
    }

    function scheduleMeasure() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    }

    measure();
    if (initialTarget) {
      window.addEventListener("pointerdown", releaseInitialTarget, { passive: true });
      window.addEventListener("wheel", releaseInitialTarget, { passive: true });
      window.addEventListener("keydown", releaseInitialTarget);
      void document.fonts.ready.then(() => {
        if (disposed || !initialTarget) return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          measure();
          releaseInitialTarget();
        });
      });
    }

    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(header);
    sheets.forEach((sheet) => observer.observe(sheet));
    motion.addEventListener("change", scheduleMeasure);
    window.addEventListener("resize", scheduleMeasure);
    return () => {
      disposed = true;
      releaseInitialTarget();
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", scheduleMeasure);
      window.removeEventListener("resize", scheduleMeasure);
      window.removeEventListener("pointerdown", releaseInitialTarget);
      window.removeEventListener("wheel", releaseInitialTarget);
      window.removeEventListener("keydown", releaseInitialTarget);
      stack.style.removeProperty("--portfolio-header-height");
      stack.removeAttribute("data-comic-stacked");
    };
  }, []);

  return <div ref={book} className={className}>{children}</div>;
}
