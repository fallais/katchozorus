import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve } from "./parts";
import type { CreatureArt } from "./painter";

/** A furry glider seen from above mid-glide: four paws flung wide, fur stretched between them. */
export const volaticotherium: CreatureArt = {
  palette: { body: "#6e5a4c", accent: "#3e322c", belly: "#d8c6ae" },
  draw: (p, c) => {
    const paw = mix(c.accent, c.belly, 0.25);
    curve(
      p,
      [
        [44, 36],
        [50, 35],
        [56, 32],
        [63, 30],
      ],
      5,
      3,
      mix(c.body, INK, 0.15),
    );
    p.polygon(
      [
        [15, 24],
        [30, 28],
        [50, 30],
        [47, 40],
        [48, 52],
        [30, 46],
        [8, 47],
        [14, 36],
      ],
      mix(c.body, INK, 0.25),
    );
    p.polygon(
      [
        [16, 26],
        [30, 30],
        [48, 32],
        [45, 40],
        [46, 50],
        [30, 44],
        [10, 45],
        [16, 36],
      ],
      mix(c.body, c.belly, 0.68),
    );
    p.patchColor = mix(c.body, c.belly, 0.45);
    for (const [from, to] of [
      [
        [24, 36],
        [13, 43],
      ],
      [
        [26, 34],
        [17, 28],
      ],
      [
        [38, 38],
        [45, 48],
      ],
      [
        [38, 35],
        [46, 33],
      ],
    ] as const) {
      p.line(from, to, 1.5, mix(c.body, c.belly, 0.45));
    }
    p.patchColor = null;
    for (const [x, y] of [
      [15, 25],
      [9, 46],
      [49, 31],
      [47, 51],
    ] as const) {
      p.ellipse([x, y], 2, 1.5, paw);
    }
    p.ellipse([31, 37], 13, 6, c.body);
    p.patchColor = c.accent;
    p.ellipse([33, 35], 9, 1.6, c.accent);
    p.patchColor = null;
    p.ellipse([16, 37], 6.5, 5.5, c.body);
    p.polygon(
      [
        [4, 39],
        [11, 34],
        [12, 41],
      ],
      c.body,
    );
    p.ellipse([4, 39], 1.4, 1.2, c.accent);
    p.ellipse([12, 41], 3, 1.5, c.belly);
    for (const x of [16, 21] as const) {
      p.polygon(
        [
          [x - 2.5, 33],
          [x, 28],
          [x + 2.5, 33],
        ],
        c.body,
      );
    }
    p.ellipse([16, 31], 0.8, 1.6, mix(c.belly, c.accent, 0.3));
    p.eye([13, 36]);
  },
};
