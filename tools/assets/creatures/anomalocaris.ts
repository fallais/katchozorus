import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const anomalocaris: CreatureArt = {
  palette: { body: "#b5523b", accent: "#e39a62", belly: "#efc497" },
  draw: (p, c) => {
    const far = mix(c.accent, INK, 0.3);
    for (let i = 0; i < 6; i += 1) {
      const x = 20 + i * 5;
      const reach = 7 - i * 0.8;
      p.polygon(
        [
          [x - 3, 35],
          [x - 1, 33 - reach],
          [x + 4, 31 - reach],
          [x + 6, 33 - reach],
          [x + 4, 36],
        ],
        far,
      );
    }
    for (const [tipX, tipY] of [
      [62, 28],
      [63, 39],
      [60, 50],
    ] as const) {
      p.polygon(
        [
          [49, 38],
          [tipX - 2, tipY - 3],
          [tipX, tipY + 2],
          [49, 42],
        ],
        c.accent,
      );
    }
    curve(
      p,
      [
        [16, 38],
        [34, 39],
        [52, 40],
      ],
      15,
      6,
      c.body,
    );
    p.ellipse([32, 42], 14, 2, c.belly);
    for (let x = 22; x <= 47; x += 5) {
      p.line([x, 33], [x, 44], 1, mix(c.body, INK, 0.3));
    }
    for (let i = 0; i < 6; i += 1) {
      const x = 20 + i * 5;
      const reach = 6 - i * 0.8;
      p.polygon(
        [
          [x - 3, 42],
          [x - 1, 45 + reach],
          [x + 4, 47 + reach],
          [x + 7, 45 + reach],
          [x + 4, 42],
        ],
        c.accent,
      );
    }
    p.line([18, 33], [20, 26], 2, far);
    p.ellipse([20, 25], 3, 3, far);
    p.ellipse([13, 38], 8, 7, c.body);
    p.ellipse([13, 42], 5, 2, c.belly);
    const arm = [
      [8, 40],
      [3, 44],
      [3, 51],
      [8, 55],
      [12, 54],
    ] as const;
    curve(p, arm, 5, 2, c.accent);
    for (const [x, y] of [
      [4, 45],
      [4, 50],
      [8, 53],
    ] as const) {
      p.polygon(
        [
          [x, y - 1],
          [x + 4, y],
          [x, y + 1],
        ],
        mix(c.accent, INK, 0.45),
      );
    }
    p.line([13, 32], [12, 25], 2, c.body);
    p.ellipse([12, 24], 3, 3, c.body);
    p.eye([12, 24]);
  },
};
