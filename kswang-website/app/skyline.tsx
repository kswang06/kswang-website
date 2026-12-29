import type { ReactNode } from "react";
import GuardiansFlyby from "./guardians-flyby";
import MansionEncounter from "./mansion-encounter";
import SanctumCreature from "./sanctum-creature";
import { skylineCameos, skylineLayers, type SkylineBuilding } from "./skyline-config";
import SpiderSwing from "./spider-swing";
import styles from "./skyline.module.css";

const depthStyles = {
  back: styles.backLayer,
  middle: styles.middleLayer,
  front: styles.frontLayer,
};

const landmarkStyles: Record<string, string> = {
  avengers: styles.avengersTower,
  baxter: styles.baxterBuilding,
  bugle: styles.dailyBugle,
  mansion: styles.xMansion,
  sanctum: styles.sanctum,
  oscorp: styles.oscorp,
  fisk: styles.fiskTower,
};

function SwingAnchor({ className }: { className: string }) {
  if (!skylineCameos.spiderMan) return null;

  return (
    <span className={`${styles.webSocket} ${className}`} data-web-anchor="">
      <span className={styles.spiderWeb} />
    </span>
  );
}

function BuildingDetails({ id }: { id: string }) {
  switch (id) {
    case "avengers":
      return (
        <>
          <span className={styles.towerRoofTrim} />
          <span className={styles.towerTopCap} />
          <span className={styles.towerEdge} />
          <span className={styles.avengersEmblem} />
        </>
      );
    case "baxter":
      return <span className={styles.baxterEmblem}>4</span>;
    case "bugle":
      return (
        <>
          <span className={styles.bugleSign}>
            D<span className={styles.bugleFault}>a</span>ily Bugle
          </span>
          <SwingAnchor className={styles.bugleWebSocket} />
        </>
      );
    case "mansion":
      return (
        <>
          <span className={`${styles.mansionWing} ${styles.mansionWingLeft}`} />
          <span className={`${styles.mansionWing} ${styles.mansionWingRight}`} />
          <span className={styles.mansionPortico} />
          {skylineCameos.xMen && <MansionEncounter />}
        </>
      );
    case "sanctum":
      return (
        <>
          <span className={styles.sanctumRoof}>
            <span className={styles.sanctumWindow} />
          </span>
          {skylineCameos.sanctumCreature && (
            <>
              <span className={styles.sanctumSmoke} />
              <span className={styles.sanctumPortal}>
                <SanctumCreature />
                <span className={styles.portalBands} />
                <span className={styles.portalRing} />
                <span className={styles.portalSparks} />
              </span>
            </>
          )}
        </>
      );
    case "oscorp":
      return <span className={styles.oscorpSign}>Oscorp</span>;
    case "fisk":
      return <span className={styles.fiskSign}>Fisk</span>;
    case "northeastern":
      return <span className={styles.northeasternSign}>N</span>;
    default:
      return null;
  }
}

function BuildingLot({ id, height, children }: { id: string; height: number; children: ReactNode }) {
  if (id === "avengers") {
    return (
      <div className={styles.avengersLot} style={{ height: `${height}%` }}>
        {children}
        <SwingAnchor className={styles.avengersWebSocket} />
        <span className={styles.towerLandingPad} />
        {skylineCameos.thor && (
          <div className={styles.bifrost}>
            <span className={styles.bifrostBeam} />
            <span className={styles.thor}>
              <span className={styles.thorCape} />
              <span className={styles.thorArmor} />
              <span className={styles.thorAxe} />
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={styles.baxterLot} style={{ height: `${height}%` }}>
      {children}
      <SwingAnchor className={styles.baxterWebSocket} />
      {skylineCameos.humanTorch && (
        <div className={styles.torchShow}>
          <div className={styles.torchTrail}><span /><span /><span /></div>
          <div className={styles.torch} />
          <div className={styles.torchSmoke} />
        </div>
      )}
    </div>
  );
}

function Building({ building }: { building: SkylineBuilding }) {
  const { id, height, facade, wide, flicker, hatch } = building;
  const hasLot = id === "avengers" || id === "baxter";
  const structure = (
    <div
      className={`${styles.building} ${landmarkStyles[id] ?? ""}`}
      data-facade={facade}
      data-wide={wide ? "" : undefined}
      data-flicker={flicker ? "" : undefined}
      data-hatch={hatch ? "" : undefined}
      data-sanctum-encounter={id === "sanctum" && skylineCameos.sanctumCreature ? "" : undefined}
      style={hasLot ? undefined : { height: `${height}%` }}
    >
      <BuildingDetails id={id} />
    </div>
  );

  return hasLot ? <BuildingLot id={id} height={height}>{structure}</BuildingLot> : structure;
}

export default function Skyline() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className={styles.hero}>
        <div className={styles.city}>
          <span className={styles.stars} />
          {skylineCameos.watcher && (
            <span className={styles.watcher}>
              <span className={styles.watcherOutline} />
              <span className={styles.watcherEyes} />
            </span>
          )}
          {skylineLayers.map(({ depth, buildings }) => (
            <div className={`${styles.layer} ${depthStyles[depth]}`} key={depth}>
              {buildings.map((building) => <Building key={building.id} building={building} />)}
            </div>
          ))}
          {skylineCameos.spiderMan && <SpiderSwing />}
          {skylineCameos.guardians && <GuardiansFlyby />}
          {skylineCameos.jeffChase && (
            <div className={styles.jeffChase}>
              <span className={styles.jeff} />
              <span className={styles.deadpool} />
            </div>
          )}
          {skylineCameos.ironMan && (
            <div className={styles.ironMan}>
              <span className={styles.ironManArmor} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
