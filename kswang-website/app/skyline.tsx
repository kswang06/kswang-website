import { skylineCameos, skylineLayers } from "./skyline-config";
import SpiderSwing from "./spider-swing";
import styles from "./skyline.module.css";

const depthStyles = {
  back: styles.backLayer,
  middle: styles.middleLayer,
  front: styles.frontLayer,
};

export default function Skyline() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className={styles.hero}>
        <div className={styles.city}>
          <span className={styles.stars} />
          {skylineLayers.map(({ depth, buildings }) => (
            <div className={`${styles.layer} ${depthStyles[depth]}`} key={depth}>
              {buildings.map(({ id, height, wide, webAnchor }) => (
                <div
                  className={styles.building}
                  data-wide={wide ? "" : undefined}
                  style={{ height: `${height}%` }}
                  key={id}
                >
                  {webAnchor && (
                    <span className={styles.webSocket} data-web-anchor>
                      <span className={styles.spiderWeb} />
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
          {skylineCameos.spiderMan && <SpiderSwing />}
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
