import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

/** Plume bases along the back, each leaning further back and curling at the tip. */
const PLUMES = [
  [22, 47, 15],
  [26, 46, 17],
  [30, 46, 18],
  [34, 46, 17],
  [38, 47, 14],
  [42, 48, 11],
] as const;

export const longisquama: CreatureArt = {
  palette: { body: "#5d7a52", accent: "#e8823a", belly: "#ded4a2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const plumeEdge = mix(c.accent, INK, 0.35);
    PLUMES.forEach(([x, y, height], i) => {
      const lean = 4 + i * 1.5;
      const tip: [number, number] = [x + lean, y - height];
      taper(p, [x, y], tip, 3, 2.5, i % 2 === 0 ? c.accent : plumeEdge);
      p.ellipse([tip[0] + 1.5, tip[1] + 0.5], 2.2, 1.6, c.accent);
    });
    curve(
      p,
      [
        [42, 52],
        [52, 55],
        [63, 58],
      ],
      4,
      1,
      c.body,
    );
    taper(p, [24, 53], [21, 57], 2.5, 2, far);
    p.rect(18, 57, 5, 2, far);
    taper(p, [40, 53], [43, 57], 3, 2, far);
    p.rect(40, 57, 5, 2, far);
    p.ellipse([31, 51], 13, 4.5, c.body);
    p.ellipse([30, 54], 9, 1.5, c.belly);
    taper(p, [27, 53], [24, 57], 3, 2.5, c.body);
    p.rect(21, 57, 6, 2, c.body);
    taper(p, [41, 53], [46, 57], 3.5, 2.5, c.body);
    p.rect(43, 57, 6, 2, c.body);
    taper(p, [20, 50], [14, 48], 5, 4.5, c.body);
    p.ellipse([10, 48.5], 6, 3.5, c.body);
    p.line([5, 50], [12, 50.5], 1, mix(c.body, INK, 0.45));
    p.eye([10, 47]);
  },
};
