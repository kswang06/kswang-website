"use client";

import { useEffect, useRef } from "react";
import styles from "./skyline.module.css";

export default function SpiderSwing() {
  const scene = useRef<HTMLDivElement>(null);
  const web = useRef<HTMLSpanElement>(null);
  const hero = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = scene.current;
    const thread = web.current;
    const figure = hero.current;
    const city = stage?.parentElement;
    if (!stage || !thread || !figure || !city) return;

    const rooftops = Array.from(city.querySelectorAll("[data-web-anchor]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const began = performance.now();

    function animate(now: number) {
      if (!stage || !thread || !figure || !city) return;
      const elapsed = (now - began) % 120000 - 43000;
      const progress = elapsed / 6500;
      stage.hidden = progress < 0 || progress >= 1 || reducedMotion.matches || rooftops.length < 2;

      if (!stage.hidden) {
        const bounds = city.getBoundingClientRect();
        const anchors = rooftops.map((roof) => {
          const rect = roof.getBoundingClientRect();
          return { x: rect.left + rect.width / 2 - bounds.left, y: rect.top - bounds.top };
        });
        const travelX = -24 + progress * (bounds.width + 48);
        const segment = anchors.findIndex((anchor, index) =>
          index === anchors.length - 1 || travelX < (anchor.x + anchors[index + 1].x) / 2,
        );
        const anchor = anchors[segment];
        const left = segment === 0 ? -24 : (anchors[segment - 1].x + anchor.x) / 2;
        const right = segment === anchors.length - 1
          ? bounds.width + 24
          : (anchor.x + anchors[segment + 1].x) / 2;
        const phase = (travelX - left) / (right - left);
        const sweep = phase - 0.12 * Math.sin(2 * Math.PI * phase);
        const x = left + (right - left) * sweep;
        const lowestAnchor = Math.max(...anchors.map((roof) => roof.y));
        const releaseHeight = lowestAnchor + bounds.height * 0.07;
        const swingDepth = Math.max(0, bounds.height * 0.92 - releaseHeight);
        const arc = Math.sin(Math.PI * phase) ** 2;
        const isOnWeb = phase >= 0.08 && phase <= 0.86;
        const y = releaseHeight + arc * swingDepth;
        const dx = x - anchor.x;
        const dy = y - anchor.y;

        thread.style.transform = `translate(${anchor.x}px, ${anchor.y}px) rotate(${Math.atan2(dy, dx)}rad)`;
        thread.style.width = `${Math.hypot(dx, dy)}px`;
        thread.style.opacity = isOnWeb ? "1" : "0";
        figure.style.transform = `translate(${x}px, ${y}px) rotate(${Math.sin(2 * Math.PI * phase) * 0.85}rad)`;
      }

      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={styles.spiderSwing} ref={scene} hidden>
      <span className={styles.spiderWeb} ref={web} />
      <span className={styles.spiderMan} ref={hero} />
    </div>
  );
}
