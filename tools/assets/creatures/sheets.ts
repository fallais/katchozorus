import { SPECIES, type SpeciesId } from "../../../src/content/species";
import type { CreatureType } from "../../../src/domain/creature/creatureType";
import { CREATURE_SHEET } from "../../../src/presentation/game/sprites/sheetLayouts";
import { INK, WHITE } from "../palette";
import { hex, mix, PixelImage } from "../pixelImage";
import { CREATURE_ART } from "./index";
import {
  CREATURE_FRAME_SIZE,
  CreaturePainter,
  STAGE_SCALE,
  TYPE_COLORS,
  type Colors,
  type CreatureArt,
} from "./painter";

function typeColors(types: readonly CreatureType[]): Colors {
  const [primary, secondary] = types;
  const body = primary === undefined ? INK : TYPE_COLORS[primary];
  return {
    body,
    accent: secondary === undefined ? mix(body, INK, 0.45) : TYPE_COLORS[secondary],
    belly: mix(body, WHITE, 0.4),
  };
}

/** All growth stages of one creature side by side, as the game's sprite sheet expects. */
export function drawCreatureSheet(art: CreatureArt, colors: Colors, seed: number): PixelImage {
  const sheet = new PixelImage(
    CREATURE_FRAME_SIZE * CREATURE_SHEET.stages.length,
    CREATURE_FRAME_SIZE,
  );
  CREATURE_SHEET.stages.forEach((stage, index) => {
    const frame = new PixelImage(CREATURE_FRAME_SIZE, CREATURE_FRAME_SIZE);
    const painter = new CreaturePainter(frame, STAGE_SCALE[stage]);
    painter.patchColor = colors.belly;
    art.draw(painter, colors);
    painter.finish(stage, seed);
    sheet.blit(frame, index * CREATURE_FRAME_SIZE, 0);
  });
  return sheet;
}

export function artColors(art: CreatureArt, types: readonly CreatureType[]): Colors {
  return art.palette
    ? {
        body: hex(art.palette.body),
        accent: hex(art.palette.accent),
        belly: hex(art.palette.belly),
      }
    : typeColors(types);
}

export function drawCreatureSheets(): ReadonlyMap<SpeciesId, PixelImage> {
  const sheets = new Map<SpeciesId, PixelImage>();
  for (const species of SPECIES) {
    const art = CREATURE_ART[species.id];
    sheets.set(
      species.id,
      drawCreatureSheet(art, artColors(art, species.types), species.dexNumber),
    );
  }
  return sheets;
}
