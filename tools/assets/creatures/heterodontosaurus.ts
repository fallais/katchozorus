import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const heterodontosaurus: CreatureArt = {
  palette: { body: "#b07a48", accent: "#3a2a1c", belly: "#ead2a4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const beak = mix(c.belly, INK, 0.35);
    for (const [x, y, height] of [
      [25, 33, 3],
      [28, 32, 4],
      [31, 31.5, 5],
      [34, 31.5, 5],
      [37, 32, 4.5],
      [40, 32.5, 4],
      [43, 32.5, 3.5],
      [46, 32, 3],
      [49, 31.5, 3],
      [52, 31, 2.5],
      [55, 30.5, 2],
    ] as const) {
      p.polygon(
        [
          [x - 1, y + 2],
          [x + 3, y - height],
          [x + 1, y + 2],
        ],
        c.accent,
      );
    }
    curve(
      p,
      [
        [38, 36],
        [48, 35],
        [56, 33],
        [62, 30],
      ],
      7,
      1.5,
      c.body,
    );
    p.ellipse([38, 40], 4, 6, far);
    taper(p, [38, 44], [41, 51], 4, 2.5, far);
    taper(p, [41, 51], [39, 58], 2.5, 2, far);
    p.rect(35, 57, 7, 3, far);
    taper(p, [25, 40], [23, 45], 2.5, 2, far);
    p.ellipse([31, 38], 9, 6.5, c.body);
    p.ellipse([29, 42.5], 6, 2, c.belly);
    p.ellipse([35, 40], 5, 7, c.body);
    taper(p, [35, 45], [38, 52], 4.5, 3, c.body);
    taper(p, [38, 52], [35, 58], 3, 2, c.body);
    p.rect(30, 57, 9, 3, c.body);
    p.polygon(
      [
        [18, 30],
        [22, 28],
        [27, 33],
        [28, 40],
        [21, 38],
      ],
      c.body,
    );
    taper(p, [23, 39], [19, 45], 3, 2.5, c.body);
    for (const [dx, dy] of [
      [-2, 1],
      [-1, 2],
      [0, 2],
    ] as const) {
      p.line([19, 45], [19 + dx, 45 + dy], 1, c.body);
    }
    p.ellipse([16, 27], 5.5, 5, c.body);
    p.polygon(
      [
        [12, 24],
        [7, 26],
        [6, 30],
        [12, 31],
      ],
      c.body,
    );
    p.polygon(
      [
        [8, 26],
        [5, 28],
        [6, 31],
        [9, 31],
      ],
      beak,
    );
    p.line([10, 30.5], [17, 30], 0.8, c.accent);
    p.polygon(
      [
        [10, 30],
        [12, 30],
        [11, 33],
      ],
      c.belly,
    );
    p.eye([16, 25.5]);
  },
};
