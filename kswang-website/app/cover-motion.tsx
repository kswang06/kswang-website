"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import styles from "./portfolio.module.css";

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const MotionPaused = createContext(false);

function subscribeToReducedMotion(onChange: () => void) {
  const preference = window.matchMedia(reducedMotionQuery);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export function useSkylineMotionPaused() {
  return useContext(MotionPaused);
}

export default function CoverMotion({ children, skyline }: { children: ReactNode; skyline: ReactNode }) {
  const foreground = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, getReducedMotion, () => false);

  useEffect(() => {
    const copy = foreground.current;
    const cover = copy?.parentElement;
    const root = cover?.closest<HTMLElement>("[data-portfolio-root]");
    const header = root?.querySelector("header");
    if (!copy || !cover || !root || !header) return;

    const measure = () => {
      const headerHeight = Math.ceil(header.getBoundingClientRect().height);
      const copyEnd = copy.offsetTop + copy.offsetHeight;
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      root.style.setProperty("--portfolio-header-height", `${headerHeight}px`);
      cover.style.setProperty("--cover-copy-end", `${copyEnd}px`);
      cover.toggleAttribute("data-hide-flybys", cover.clientHeight < copyEnd + 16.5 * rem);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(copy);
    observer.observe(cover);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--portfolio-header-height");
      cover.style.removeProperty("--cover-copy-end");
      cover.removeAttribute("data-hide-flybys");
    };
  }, []);

  return (
    <MotionPaused.Provider value={paused || reducedMotion}>
      <div ref={foreground} className={`${styles.coverForeground} relative z-10 mx-auto w-full max-w-6xl px-6 pt-12 text-center sm:px-10 sm:pt-18`}>
        {children}
        <button
          type="button"
          className={styles.motionToggle}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          Pause skyline motion
        </button>
      </div>
      <div className="pointer-events-none absolute inset-0" data-skyline-paused={paused ? "" : undefined}>
        {skyline}
      </div>
    </MotionPaused.Provider>
  );
}
