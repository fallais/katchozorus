import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const hesperornis: CreatureArt = {
  palette: { body: "#33424d", accent: "#c98f3a", belly: "#ece7d8" },
  draw: (p, c) => {
    const far = mix(c.accent, INK, 0.35);
    taper(p, [47, 50], [54, 57], 4, 3, far);
    p.polygon(
      [
        [52, 55],
        [62, 57],
        [62, 60],
        [50, 60],
      ],
      far,
    );
    p.polygon(
      [
        [50, 42],
        [62, 45],
        [61, 49],
        [50, 51],
      ],
      mix(c.body, INK, 0.3),
    );
    p.polygon(
      [
        [14, 42],
        [22, 37],
        [36, 36],
        [49, 41],
        [55, 47],
        [48, 54],
        [32, 57],
        [18, 54],
        [12, 48],
      ],
      c.body,
    );
    p.polygon(
      [
        [13, 47],
        [22, 49],
        [36, 51],
        [47, 53],
        [32, 57],
        [18, 54],
      ],
      c.belly,
    );
    p.polygon(
      [
        [27, 41],
        [36, 42],
        [39, 45],
        [30, 45],
      ],
      mix(c.body, INK, 0.35),
    );
    taper(p, [42, 51], [44, 57], 5, 3, c.accent);
    p.polygon(
      [
        [41, 55],
        [47, 56],
        [50, 60],
        [34, 60],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [18, 44],
        [13, 35],
        [16, 24],
        [17, 17],
      ],
      10,
      6,
      c.body,
    );
    p.patchColor = c.belly;
    curve(
      p,
      [
        [14, 45],
        [10, 36],
        [13, 26],
      ],
      3.5,
      2,
      c.belly,
    );
    p.ellipse([16, 14], 6, 5, c.body);
    p.polygon(
      [
        [13, 11],
        [0, 16],
        [0, 17.5],
        [13, 16.5],
      ],
      c.accent,
    );
    p.polygon(
      [
        [13, 16.5],
        [1, 18],
        [2, 20],
        [14, 18.5],
      ],
      mix(c.accent, INK, 0.25),
    );
    for (const x of [3, 6, 9])
      p.polygon(
        [
          [x, 16.8],
          [x + 1.6, 16.8],
          [x + 0.8, 18.8],
        ],
        WHITE,
      );
    p.polygon(
      [
        [18, 9],
        [25, 12],
        [21, 16],
      ],
      mix(c.body, INK, 0.3),
    );
    p.eye([16, 13]);
  },
};
