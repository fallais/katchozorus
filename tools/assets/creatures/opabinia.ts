import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const opabinia: CreatureArt = {
  palette: { body: "#8c8a56", accent: "#c4683f", belly: "#d4cf9e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    for (let i = 0; i < 6; i += 1) {
      const x = 24 + i * 5;
      p.polygon(
        [
          [x - 2, 37],
          [x + 2, 31 + i * 0.5],
          [x + 6, 32 + i * 0.5],
          [x + 4, 38],
        ],
        far,
      );
    }
    for (const [tipX, tipY] of [
      [62, 32],
      [62, 40],
      [61, 48],
    ] as const) {
      p.polygon(
        [
          [52, 39],
          [tipX - 1, tipY - 3],
          [tipX, tipY + 2],
          [52, 43],
        ],
        c.accent,
      );
    }
    curve(
      p,
      [
        [22, 40],
        [38, 40],
        [54, 41],
      ],
      13,
      6,
      c.body,
    );
    p.ellipse([36, 43], 13, 2, c.belly);
    for (let x = 27; x <= 50; x += 5) {
      p.line([x, 35], [x, 45], 1, mix(c.body, INK, 0.3));
    }
    for (let i = 0; i < 6; i += 1) {
      const x = 24 + i * 5;
      p.polygon(
        [
          [x - 2, 44],
          [x + 2, 50 - i * 0.5],
          [x + 6, 49 - i * 0.5],
          [x + 4, 43],
        ],
        c.body,
      );
    }
    curve(
      p,
      [
        [17, 42],
        [10, 46],
        [6, 51],
        [4, 54],
      ],
      4,
      2,
      c.body,
    );
    p.polygon(
      [
        [2, 54],
        [4, 52],
        [7, 54],
        [4, 58],
      ],
      c.accent,
    );
    p.line([4, 54], [4, 58], 1, mix(c.accent, INK, 0.5));
    p.ellipse([20, 39], 7, 6, c.body);
    const eyeBall = mix(c.belly, INK, 0.15);
    for (const [x, y, tone] of [
      [27, 23, far],
      [22, 20, far],
      [12, 24, c.body],
      [17, 21, c.body],
    ] as const) {
      p.line([20, 35], [x, y], 1.5, tone);
      p.ellipse([x, y], 2.5, 2.5, tone === far ? mix(eyeBall, INK, 0.3) : eyeBall);
    }
    p.line([20, 35], [22, 27], 2, c.body);
    p.ellipse([22, 27], 2.5, 2.5, eyeBall);
    p.eye([22, 27]);
  },
};
