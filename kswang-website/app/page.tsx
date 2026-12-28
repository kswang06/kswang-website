import styles from "./skyline.module.css";
import SpiderSwing from "./spider-swing";
import MansionEncounter from "./mansion-encounter";

const skylineLayers = [
  [42, 92, 49, 75, 55, 82, 62, 46, 73, 57, 68, 45],
  [57, 38, 69, 158, 75, 100, 47, 139, 53, 122, 43, 61],
  [32, 45, 56, 40, 23, 33, 44, 27, 63, 51, 31, 42],
];

export default function Home() {
  return (
    <main>
      <div className={styles.hero}>
        <div className={styles.city} aria-hidden="true">
          {skylineLayers.map((heights, layer) => (
            <div className={styles.layer} key={layer}>
              {heights.map((height, building) => {
                if (layer === 1 && building === 3) {
                  return (
                    <div className={styles.avengersLot} key={building} style={{ height: `${height}%` }}>
                      <div className={`${styles.building} ${styles.avengersTower}`} data-web-anchor="">
                        <span className={styles.towerRoofTrim} />
                        <span className={styles.towerTopCap} />
                        <span className={styles.towerEdge} />
                        <span className={styles.avengersEmblem} />
                      </div>
                      <div className={styles.bifrost}>
                        <span className={styles.bifrostBeam} />
                        <span className={styles.thor} />
                      </div>
                    </div>
                  );
                }
                const isBaxterBuilding = layer === 1 && building === 7;
                const isDailyBugle = layer === 1 && building === 9;
                const isXMansion = layer === 2 && building === 2;
                const isSanctum = layer === 2 && building === 8;
                const isOscorp = layer === 0 && building === 1;
                const landmark = isBaxterBuilding
                    ? styles.baxterBuilding
                    : isDailyBugle
                      ? styles.dailyBugle
                      : isXMansion
                        ? styles.xMansion
                        : isSanctum
                          ? styles.sanctum
                          : isOscorp
                            ? styles.oscorp
                            : "";

                return (
                <div
                  className={`${styles.building} ${landmark}`}
                  key={building}
                  data-web-anchor={layer === 1 && [7, 9].includes(building) ? "" : undefined}
                  style={{ height: `${height}%` }}
                >
                  {isBaxterBuilding && (
                    <span className={styles.baxterEmblem}>4</span>
                  )}
                  {isDailyBugle && (
                    <span className={styles.bugleSign}>
                      D<span className={styles.bugleFault}>a</span>ily Bugle
                    </span>
                  )}
                  {isXMansion && (
                    <>
                      <span className={`${styles.mansionWing} ${styles.mansionWingLeft}`} />
                      <span className={`${styles.mansionWing} ${styles.mansionWingRight}`} />
                      <span className={styles.mansionPortico} />
                      <MansionEncounter />
                    </>
                  )}
                  {isSanctum && (
                    <>
                      <span className={styles.sanctumRoof}>
                        <span className={styles.sanctumWindow} />
                      </span>
                      <span className={styles.sanctumSmoke} />
                      <span className={styles.sanctumPortal}>
                        <span className={styles.portalCreature} />
                        <span className={styles.portalRing} />
                        <span className={styles.portalSparks} />
                      </span>
                    </>
                  )}
                  {isOscorp && <span className={styles.oscorpSign}>Oscorp</span>}
                </div>
                );
              })}
            </div>
          ))}
          <SpiderSwing />
          <div className={styles.ironMan}>
            <span className={styles.ironManArmor} />
          </div>
          <div className={styles.torchShow}>
            <div className={styles.torchTrail}>
              <span />
              <span />
              <span />
            </div>
            <div className={styles.torch} />
            <div className={styles.torchSmoke} />
          </div>
        </div>
        <header className="relative mx-auto max-w-2xl space-y-4 px-6 pt-20 text-center text-white sm:pt-28">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
            Hello World
          </h1>
          <h2 className="text-xl font-semibold">
            This is a section for something else
          </h2>
          <p className="leading-relaxed">
            this is a paragraph{" "}
            <a
              href="https://github.com/kswang06/kswang-website"
              className="text-sky-200 underline"
            >
              git repo
            </a>
          </p>
        </header>
      </div>

      <section id="projects" className="mx-auto max-w-2xl px-6 py-12 text-center">
        <h2 className="text-2xl font-semibold">Projects</h2>
        <ul className="mt-4 list-inside list-disc space-y-2">
          <li>My personal website</li>
          <li>My first class project</li>
        </ul>
      </section>
    </main>
  );
}
