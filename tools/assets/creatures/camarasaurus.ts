import { INK } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const camarasaurus: CreatureArt = {
  palette: { body: "#8a8a7a", accent: "#5a5a4e", belly: "#d8d4be" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [42, 32],
        [50, 34],
        [56, 39],
        [60, 45],
        [62, 51],
        [59, 50],
        [54, 45],
        [47, 44],
      ],
      c.body,
    );
    pillarLeg(p, 27, 40, 6, far);
    pillarLeg(p, 47, 42, 6, far);
    p.polygon(
      [
        [18, 34],
        [26, 29],
        [38, 29],
        [48, 33],
        [52, 40],
        [48, 48],
        [32, 50],
        [20, 46],
      ],
      c.body,
    );
    p.ellipse([34, 46], 12, 3, c.belly);
    for (const [x, y] of [
      [28, 32],
      [34, 31],
      [40, 32],
      [46, 35],
    ] as const) {
      p.ellipse([x, y], 2.2, 1.4, c.accent);
    }
    pillarLeg(p, 19, 41, 7, c.body);
    pillarLeg(p, 40, 43, 8, c.body);
    p.polygon(
      [
        [17, 38],
        [13, 26],
        [11, 18],
        [17, 15],
        [21, 22],
        [30, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 21],
        [2, 16],
        [4, 12],
        [8, 9],
        [12, 10],
        [16, 11],
        [18, 15],
        [17, 20],
        [12, 22],
        [5, 22.5],
      ],
      c.body,
    );
    p.ellipse([6.5, 13.5], 1, 1.2, c.accent);
    p.line([3, 19.5], [11, 20], 0.8, c.accent);
    p.eye([13, 14]);
  },
};
