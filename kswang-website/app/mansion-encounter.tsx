"use client";

import { useState } from "react";
import styles from "./skyline.module.css";

const heroes = [
  "gambit",
  "cyclops",
  "storm",
  "professor-x",
  "jubilee",
  "jean-grey",
  "nightcrawler",
  "wolverine",
  "iceman",
  "rogue",
  "magneto",
];

export default function MansionEncounter() {
  const [heroIndex, setHeroIndex] = useState(0);

  return (
    <span
      className={styles.mansionEncounter}
      data-hero={heroes[heroIndex]}
      onAnimationIteration={(event) => {
        if (event.target === event.currentTarget) {
          setHeroIndex((index) => (index + 1) % heroes.length);
        }
      }}
    >
      <span className={styles.sentinel} />
      <span className={styles.sentinel} />
      <span className={styles.gambit} />
      <span className={styles.chargedCard} />
      <span className={styles.chargedCard} />
      <span className={styles.cardBurst} />
      <span className={styles.cardBurst} />
    </span>
  );
}
