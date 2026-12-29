"use client";

import { useEffect, useRef } from "react";
import styles from "./skyline.module.css";

export default function SpiderSwing() {
  const scene = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = scene.current;
    const figure = hero.current;
    const city = stage?.parentElement;
    if (!stage || !figure || !city) return;

    const sockets = Array.from(city.querySelectorAll<HTMLElement>("[data-web-anchor]"));
    const threads = sockets.map((socket) => socket.firstElementChild as HTMLElement);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const began = performance.now();

    function animate(now: number) {
      if (!stage || !figure || !city) return;
      const elapsed = (now - began) % 120000 - 43000;
      const progress = elapsed / 6500;
      stage.hidden = progress < 0 || progress >= 1 || reducedMotion.matches || sockets.length < 2;

      if (!stage.hidden) {
        const bounds = { width: city.clientWidth, height: city.clientHeight };
        const anchors = sockets.map((socket) => {
          let x = 0;
          let y = 0;
          let element: HTMLElement | null = socket;

          while (element && element !== city) {
            x += element.offsetLeft;
            y += element.offsetTop;
            element = element.offsetParent as HTMLElement | null;
          }

          return { x, y };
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
        const isOnWeb = phase >= 0.025 && phase <= 0.96;
        const y = releaseHeight + arc * swingDepth;
        const dx = x - anchor.x;
        const dy = y - anchor.y;

        const thread = threads[segment];
        thread.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
        thread.style.width = `${Math.hypot(dx, dy)}px`;
        threads.forEach((line, index) => {
          line.style.opacity = isOnWeb && index === segment ? "1" : "0";
        });
        const angle = Math.atan2(-dx, dy) * 0.75;
        figure.style.transform = `translate(${x}px, ${y}px) rotate(${angle}rad)`;
      } else {
        threads.forEach((line) => { line.style.opacity = "0"; });
      }

      frame = requestAnimationFrame(animate);
    }

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={styles.spiderSwing} ref={scene} hidden>
      <span className={styles.spiderMan} ref={hero} />
    </div>
  );
}
