import type { CreatureArt } from "./painter";
import { pillarLeg, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const scutosaurus: CreatureArt = {
  palette: { body: "#7c7d64", accent: "#cdbf96", belly: "#a6a284" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [48, 46], [60, 52], 6, 2, c.body);
    pillarLeg(p, 22, 50, 6, far);
    pillarLeg(p, 42, 50, 6, far);
    p.ellipse([34, 44], 18, 12, c.body);
    p.ellipse([33, 51], 13, 3, c.belly);
    for (const [x, y] of [
      [22, 38],
      [29, 35],
      [36, 34],
      [43, 36],
      [48, 41],
      [25, 44],
      [32, 42],
      [39, 41],
      [45, 46],
    ] as const) {
      p.ellipse([x, y], 2, 1.6, c.accent);
    }
    pillarLeg(p, 17, 51, 7, c.body);
    pillarLeg(p, 39, 52, 7, c.body);
    p.ellipse([11, 44], 7, 6, c.body);
    for (const [x, y] of [
      [6, 50],
      [11, 51],
      [16, 50],
    ] as const) {
      p.polygon(
        [
          [x - 2, y - 1],
          [x, y + 3],
          [x + 2, y - 1],
        ],
        c.accent,
      );
    }
    p.ellipse([7, 41], 2, 1.5, c.accent);
    p.eye([10, 42]);
  },
};
