import type { Point } from "../painter";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";
import type { CreatureArt, CreaturePainter } from "./painter";

/**
 * A bat-like wing: skin stretched between the arm, the long fingers and the rod-shaped wrist
 * bone, with a scalloped trailing edge between each support.
 */
function skinWing(
  p: CreaturePainter,
  shoulder: Point,
  wrist: Point,
  tips: readonly Point[],
  hip: Point,
  skin: Rgba,
  bone: Rgba,
): void {
  const outline: Point[] = [shoulder, wrist];
  const supports = [...tips, hip];
  supports.forEach((support, i) => {
    outline.push(support);
    const next = supports[i + 1];
    if (next === undefined) return;
    const midX = (support[0] + next[0]) / 2;
    const midY = (support[1] + next[1]) / 2;
    outline.push([midX + (wrist[0] - midX) * 0.2, midY + (wrist[1] - midY) * 0.2]);
  });
  p.polygon(outline, skin);
  p.line(shoulder, wrist, 2.5, bone);
  for (const tip of tips) p.line(wrist, tip, 1.2, bone);
}

export const yi: CreatureArt = {
  palette: { body: "#4b3a30", accent: "#b07b55", belly: "#cdb08c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    skinWing(
      p,
      [36, 38],
      [44, 26],
      [
        [50, 12],
        [58, 16],
        [62, 26],
      ],
      [42, 44],
      mix(c.accent, INK, 0.3),
      far,
    );
    p.polygon(
      [
        [40, 42],
        [52, 44],
        [54, 47],
        [40, 47],
      ],
      c.body,
    );
    p.line([38, 46], [44, 54], 2, far);
    p.ellipse([32, 42], 9, 6, c.body);
    p.ellipse([31, 45], 6, 2.5, c.belly);
    skinWing(
      p,
      [28, 38],
      [24, 22],
      [
        [14, 6],
        [26, 4],
        [36, 10],
      ],
      [38, 42],
      c.accent,
      c.body,
    );
    p.line([33, 46], [35, 55], 2, c.body);
    p.ellipse([20, 37], 7, 6, c.body);
    p.polygon(
      [
        [15, 32],
        [17, 26],
        [21, 31],
      ],
      c.body,
    );
    p.polygon(
      [
        [20, 31],
        [25, 27],
        [25, 34],
      ],
      c.body,
    );
    p.polygon(
      [
        [8, 38],
        [14, 34],
        [16, 40],
        [11, 41],
      ],
      c.body,
    );
    p.eye([17, 35]);
  },
};
