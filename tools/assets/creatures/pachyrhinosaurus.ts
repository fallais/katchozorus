import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const pachyrhinosaurus: CreatureArt = {
  palette: { body: "#7a6852", accent: "#a5703e", belly: "#cdbf9d" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const bone = mix(c.belly, c.body, 0.3);
    p.rect(26, 48, 5, 10, far);
    p.rect(44, 48, 5, 10, far);
    p.polygon(
      [
        [50, 38],
        [62, 42],
        [52, 48],
      ],
      c.body,
    );
    p.ellipse([40, 42], 16, 10, c.body);
    p.ellipse([40, 48], 12, 3, c.belly);
    for (const x of [28, 46]) {
      p.rect(x, 48, 6, 10, c.body);
      p.rect(x - 1, 57, 8, 3, c.body);
    }
    for (const [base, tip] of [
      [
        [22, 20],
        [24, 12],
      ],
      [
        [28, 21],
        [33, 13],
      ],
      [
        [32, 26],
        [38, 22],
      ],
      [
        [33, 32],
        [39, 31],
      ],
    ] as const) {
      p.polygon([[base[0] - 2, base[1]], tip, [base[0] + 2, base[1] + 1]], bone);
    }
    p.polygon(
      [
        [14, 34],
        [16, 24],
        [22, 18],
        [30, 20],
        [34, 26],
        [34, 36],
        [26, 44],
        [18, 44],
      ],
      c.accent,
    );
    p.polygon(
      [
        [20, 28],
        [24, 23],
        [29, 25],
        [30, 32],
        [25, 36],
      ],
      mix(c.accent, INK, 0.2),
    );
    p.polygon(
      [
        [4, 46],
        [6, 38],
        [14, 33],
        [24, 36],
        [24, 46],
        [14, 51],
        [6, 51],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 49],
        [5, 44],
        [9, 50],
      ],
      bone,
    );
    p.polygon(
      [
        [5, 39],
        [8, 35],
        [15, 34],
        [16, 38],
        [10, 41],
      ],
      bone,
    );
    p.eye([18, 40]);
  },
};
