import { getSpecies } from "@/content/catalog";
import { stageAt, type GrowthStage } from "@/domain/creature/species";
import { CREATURE_SHEET } from "./sheetLayouts";

export const stageFrame = (stage: GrowthStage): number => CREATURE_SHEET.stages.indexOf(stage);

/** Sheet frame showing a creature at the growth stage its level puts it in. */
export const creatureFrame = (speciesId: string, level: number): number =>
  stageFrame(stageAt(getSpecies(speciesId), level).stage);
