import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const guanlong: CreatureArt = {
  palette: { body: "#c08a50", accent: "#d84a2a", belly: "#f0d8a8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const fuzz = mix(c.body, INK, 0.15);
    const claw = mix(c.belly, INK, 0.2);
    curve(
      p,
      [
        [44, 34],
        [53, 31],
        [63, 26],
      ],
      8,
      1.5,
      c.body,
    );
    p.ellipse([40, 38], 4.5, 6, far);
    taper(p, [40, 42], [43, 50], 4, 3, far);
    taper(p, [43, 50], [41, 58], 3, 2, far);
    p.rect(37, 57, 8, 3, far);
    taper(p, [28, 36], [24, 42], 3, 2.5, far);
    taper(p, [24, 42], [19, 43], 2.5, 2, far);
    for (const [dx, dy] of [
      [-3, -1],
      [-3, 1.5],
      [-1, 3],
    ] as const) {
      p.line([19, 43], [19 + dx, 43 + dy], 1, mix(claw, INK, 0.25));
    }
    for (const [x, y] of [
      [27, 30.5],
      [30, 29.5],
      [33, 29],
      [36, 28.5],
      [39, 28.5],
      [42, 28.5],
      [45, 29],
      [48, 29],
      [51, 29],
    ] as const) {
      p.polygon(
        [
          [x - 1, y + 2],
          [x + 3, y - 0.5],
          [x + 2, y + 2],
        ],
        fuzz,
      );
    }
    p.ellipse([35, 35], 11, 6.5, c.body);
    p.ellipse([33, 39], 7, 2, c.belly);
    p.ellipse([38, 38], 5, 7, c.body);
    taper(p, [38, 43], [33, 51], 4.5, 3, c.body);
    taper(p, [33, 51], [34, 58], 3, 2, c.body);
    p.rect(30, 57, 8, 3, c.body);
    for (const [x, y] of [
      [22.5, 20.5],
      [24.5, 23.5],
      [26.5, 26.5],
      [28.5, 29.5],
    ] as const) {
      p.polygon(
        [
          [x - 1.5, y + 1],
          [x + 2.5, y - 0.5],
          [x + 1, y + 2.5],
        ],
        fuzz,
      );
    }
    curve(
      p,
      [
        [29, 34],
        [25, 29],
        [22, 24],
        [20, 21],
      ],
      6,
      4.5,
      c.body,
    );
    p.polygon(
      [
        [4, 19],
        [7, 15.5],
        [11, 12.5],
        [15, 10.5],
        [19, 9.5],
        [24, 9],
        [21, 12],
        [21, 16],
        [19, 18.5],
      ],
      c.accent,
    );
    for (const [x, y] of [
      [10, 14.5],
      [14, 12],
      [18, 11],
    ] as const) {
      p.line([x - 1, 18.5], [x, y], 1, mix(c.accent, INK, 0.35));
    }
    p.polygon(
      [
        [2, 21],
        [6, 18],
        [19, 17],
        [23, 20],
        [22, 24],
        [17, 26],
        [3, 24],
      ],
      c.body,
    );
    p.line([4, 23], [16, 24], 1, mix(c.body, INK, 0.55));
    taper(p, [30, 37], [26, 44], 3, 2.5, c.body);
    taper(p, [26, 44], [20, 46], 2.5, 2, c.body);
    for (const [dx, dy] of [
      [-3, -1],
      [-3, 1.5],
      [-1, 3],
    ] as const) {
      p.line([20, 46], [20 + dx, 46 + dy], 1.5, claw);
    }
    p.eye([17, 21]);
  },
};
