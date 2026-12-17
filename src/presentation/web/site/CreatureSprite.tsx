import type { GrowthStage } from "@/domain/creature/species";
import styles from "./CreatureSprite.module.css";

const STAGE_CLASS: Readonly<Record<GrowthStage, string | undefined>> = {
  hatchling: styles.hatchling,
  juvenile: styles.juvenile,
  adult: styles.adult,
};

/** One frame of a creature's sheet, sized by its container; creatures face left unless turned. */
export function CreatureSprite({
  assetsBaseUrl,
  speciesId,
  name,
  stage = "adult",
  turned = false,
}: {
  readonly assetsBaseUrl: string;
  readonly speciesId: string;
  readonly name: string;
  readonly stage?: GrowthStage;
  readonly turned?: boolean;
}) {
  return (
    <span
      role="img"
      aria-label={name}
      className={[styles.sprite, STAGE_CLASS[stage], turned ? styles.turned : ""].join(" ")}
      style={{
        backgroundImage: `url(${assetsBaseUrl}assets/sprites/creatures/${speciesId}.png)`,
      }}
    />
  );
}
