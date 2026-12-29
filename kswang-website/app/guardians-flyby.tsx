import styles from "./guardians-flyby.module.css";

const pursuits = ["kree", "sovereign"] as const;

export default function GuardiansFlyby() {
  return pursuits.map((pursuit) => (
    <div className={styles.lane} data-pursuit={pursuit} key={pursuit}>
      <div className={styles.formation}>
        <span className={styles.guardiansShip} />
        <span className={styles.pursuitLeader} />
        <span className={`${styles.fighter} ${styles.high}`} />
        <span className={`${styles.fighter} ${styles.low}`} />
        <span className={`${styles.bolt} ${styles.high}`} />
        <span className={`${styles.bolt} ${styles.low}`} />
      </div>
    </div>
  ));
}
