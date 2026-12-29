"use client";

import { useEffect, useRef } from "react";
import { useSkylineMotionPaused } from "./cover-motion";
import styles from "./skyline.module.css";

const cycleDuration = 120_000;
const swingStart = 43_000;
const swingDuration = 6_500;

export default function SpiderSwing() {
  const scene = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLSpanElement>(null);
  const elapsedBeforePause = useRef(0);
  const paused = useSkylineMotionPaused();

  useEffect(() => {
    const stage = scene.current;
    const figure = hero.current;
    const city = stage?.parentElement;
    if (!stage || !figure || !city || paused) return;

    const sockets = Array.from(city.querySelectorAll<HTMLElement>("[data-web-anchor]"));
    const threads = sockets.map((socket) => socket.firstElementChild as HTMLElement);
    if (sockets.length < 2) return;

    let frame = 0;
    let timer = 0;
    const startedAt = performance.now() - elapsedBeforePause.current;

    function schedule(now: number) {
      const phase = (now - startedAt) % cycleDuration;
      if (phase >= swingStart && phase < swingStart + swingDuration) {
        frame = requestAnimationFrame(animate);
        return;
      }

      const delay = phase < swingStart ? swingStart - phase : cycleDuration - phase + swingStart;
      timer = window.setTimeout(() => schedule(performance.now()), Math.ceil(delay));
    }

    function animate(now: number) {
      if (!stage || !figure || !city) return;
      const cyclePhase = (now - startedAt) % cycleDuration;
      const progress = (cyclePhase - swingStart) / swingDuration;
      if (progress < 0 || progress >= 1) {
        stage.hidden = true;
        threads.forEach((line) => { line.style.opacity = "0"; });
        schedule(now);
        return;
      }

      stage.hidden = false;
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

      frame = requestAnimationFrame(animate);
    }

    schedule(performance.now());
    return () => {
      elapsedBeforePause.current = performance.now() - startedAt;
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [paused]);

  return (
    <div className={styles.spiderSwing} ref={scene} hidden>
      <span className={styles.spiderMan} ref={hero} />
    </div>
  );
}
