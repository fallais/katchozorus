import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg, taper } from "./parts";
import type { CreatureArt } from "./painter";

const FLANK_SPIKES = [17, 23, 29, 35, 41, 47] as const;

export const gargoyleosaurus: CreatureArt = {
  palette: { body: "#7e7058", accent: "#4a3e2e", belly: "#cbbc98" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const bone = mix(c.belly, WHITE, 0.25);
    const farBone = mix(bone, INK, 0.25);
    pillarLeg(p, 21, 50, 4, far);
    pillarLeg(p, 43, 50, 4, far);
    taper(p, [48, 47], [62, 47], 8, 2, c.body);
    for (const [x, y, s] of [
      [52, 45, 3],
      [56, 46, 2.5],
      [60, 46.5, 2],
    ] as const) {
      p.polygon(
        [
          [x - s, y],
          [x + s * 0.6, y - s - 1],
          [x + s * 0.4, y],
        ],
        bone,
      );
      p.polygon(
        [
          [x - s, y + 2],
          [x + s, y + s + 2.5],
          [x + s * 0.4, y + 2],
        ],
        farBone,
      );
    }
    for (const x of [20, 26, 32, 38, 44]) {
      const top = 47 - 9 * Math.sqrt(Math.max(0, 1 - ((x - 32) / 18) ** 2));
      p.polygon(
        [
          [x - 2, top + 2],
          [x + 0.5, top - 2.5],
          [x + 2, top + 2],
        ],
        bone,
      );
    }
    p.ellipse([32, 47], 18, 9, c.body);
    p.ellipse([32, 54.5], 11, 1.8, c.belly);
    for (const [y, xs] of [
      [41, [22, 28, 34, 40]],
      [45, [18, 24, 30, 36, 42, 47]],
    ] as const) {
      for (const x of xs) {
        p.ellipse([x, y], 2.4, 1.6, c.accent);
        p.ellipse([x - 0.5, y - 0.6], 0.9, 0.6, c.body);
      }
    }
    p.line([15, 48.5], [49, 48.5], 1.5, c.accent);
    for (const x of FLANK_SPIKES) {
      p.polygon(
        [
          [x - 2, 48],
          [x + 5, 54],
          [x + 2, 48],
        ],
        bone,
      );
    }
    pillarLeg(p, 16, 51, 5, c.body);
    pillarLeg(p, 38, 51, 5, c.body);
    p.polygon(
      [
        [16, 44],
        [21, 41],
        [19, 45],
      ],
      bone,
    );
    p.polygon(
      [
        [4, 52],
        [5, 49],
        [11, 45],
        [17, 44],
        [19, 49],
        [16, 54],
        [8, 54],
      ],
      c.body,
    );
    p.polygon(
      [
        [15, 44],
        [21, 41.5],
        [18.5, 46.5],
      ],
      bone,
    );
    p.polygon(
      [
        [14, 51],
        [20, 53],
        [15, 54],
      ],
      bone,
    );
    p.line([9, 46.5], [15, 45], 1.2, c.accent);
    p.line([5, 52], [10, 52.5], 1, mix(c.body, INK, 0.5));
    p.eye([13, 48]);
  },
};
