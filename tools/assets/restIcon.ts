import { REST_ICON } from "../../src/presentation/game/sprites/sheetLayouts";
import { outline, shadeVolume } from "./painter";
import { PALETTE } from "./palette";
import { PixelImage } from "./pixelImage";

const BED = [
  "H...............",
  "H.PPP...........",
  "HPPPPP.BBBBBBBB.",
  "HPPPPPBBBBBBBBBB",
  "HFFFFFFFFFFFFFFF",
  "HFFFFFFFFFFFFFFF",
  "HL............L.",
  "HL............L.",
];

/** A furs-and-pillow bed seen from the side, floating over the places the team can rest. */
export function drawRestIcon(): PixelImage {
  const image = new PixelImage(REST_ICON.width, REST_ICON.height);
  const left = Math.floor((REST_ICON.width - (BED[0]?.length ?? 0)) / 2);
  const top = Math.floor((REST_ICON.height - BED.length) / 2);
  image.pattern(left, top, BED, {
    ".": null,
    H: PALETTE.logDark,
    L: PALETTE.logDark,
    F: PALETTE.log,
    P: PALETTE.bone,
    B: PALETTE.fur,
  });
  shadeVolume(image, { highlightDepth: 1, shadowDepth: 1 });
  outline(image);
  return image;
}
