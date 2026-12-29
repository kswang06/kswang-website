"use client";

import { useEffect, useRef } from "react";
import styles from "./skyline.module.css";

export default function SanctumCreature() {
  const creature = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const figure = creature.current;
    const sanctum = figure?.closest<HTMLElement>("[data-sanctum]");
    if (!figure || !sanctum) return;

    const updateLights = () => {
      const animation = figure.getAnimations()[0];
      const timing = animation?.effect?.getTiming();
      const currentTime = animation?.currentTime;
      let flash = false;

      if (typeof currentTime === "number" && typeof timing?.duration === "number" && timing.duration > 0) {
        // Match the portal's closing keyframes, independent of its easing.
        const iterationTime = (currentTime - (timing.delay ?? 0)) % timing.duration;
        const progress = iterationTime / timing.duration;
        flash =
          (progress >= 0.28125 && progress < 0.2845) ||
          (progress >= 0.2857 && progress < 0.289917);
      }

      if (flash !== sanctum.hasAttribute("data-fight-lights")) {
        sanctum.toggleAttribute("data-fight-lights", flash);
      }
    };

    const timer = window.setInterval(updateLights, 50);
    return () => {
      window.clearInterval(timer);
      sanctum.removeAttribute("data-fight-lights");
    };
  }, []);

  return <span className={styles.portalCreature} ref={creature} />;
}
