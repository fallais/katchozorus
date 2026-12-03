import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const ornitholestes: CreatureArt = {
  palette: { body: "#a88a5a", accent: "#6a3e24", belly: "#ecdcb4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const claw = mix(c.belly, INK, 0.2);
    curve(
      p,
      [
        [44, 36],
        [52, 34],
        [58, 30],
        [63, 25],
      ],
      7,
      1.5,
      c.body,
    );
    p.ellipse([39, 39], 4, 6, far);
    taper(p, [39, 43], [44, 50], 4, 3, far);
    taper(p, [44, 50], [43, 58], 3, 2, far);
    p.rect(39, 57, 7, 3, far);
    taper(p, [27, 37], [22, 42], 3, 2.5, far);
    taper(p, [22, 42], [16, 41], 2.5, 2, far);
    for (const [dx, dy] of [
      [-3, -1],
      [-3, 2],
      [-1, 3],
    ] as const) {
      p.line([16, 41], [16 + dx, 41 + dy], 1, mix(claw, INK, 0.25));
    }
    p.ellipse([34, 37], 10, 6, c.body);
    p.ellipse([32, 41], 7, 2, c.belly);
    p.ellipse([37, 39], 4.5, 7, c.body);
    for (const x of [29, 34, 39, 44, 49]) {
      p.polygon(
        [
          [x, 32.5],
          [x + 2.5, 32.5],
          [x + 0.5, 37],
        ],
        c.accent,
      );
    }
    taper(p, [37, 44], [31, 51], 4, 3, c.body);
    taper(p, [31, 51], [32, 58], 3, 2, c.body);
    p.rect(28, 57, 8, 3, c.body);
    curve(
      p,
      [
        [28, 35],
        [24, 30],
        [21, 25],
      ],
      6,
      4,
      c.body,
    );
    p.polygon(
      [
        [7, 24],
        [11, 20],
        [17, 18],
        [22, 20],
        [24, 24],
        [20, 28],
        [8, 27],
      ],
      c.body,
    );
    p.line([9, 26], [19, 26], 1, mix(c.body, INK, 0.55));
    taper(p, [29, 38], [24, 44], 3, 2.5, c.body);
    taper(p, [24, 44], [17, 45], 2.5, 2, c.body);
    for (const [dx, dy] of [
      [-3, -1],
      [-3, 2],
      [-1, 3],
    ] as const) {
      p.line([17, 45], [17 + dx, 45 + dy], 1.5, claw);
    }
    p.eye([17, 22]);
  },
};
