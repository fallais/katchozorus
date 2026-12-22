import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const nanuqsaurus: CreatureArt = {
  palette: { body: "#d9dcd6", accent: "#6f7f8c", belly: "#f6f4ea" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    const fringe = mix(c.body, c.accent, 0.35);
    taper(p, [32, 40], [29, 49], 8, 5, far);
    taper(p, [29, 49], [31, 57], 5, 4, far);
    p.rect(24, 56, 10, 4, far);
    curve(
      p,
      [
        [42, 35],
        [52, 34],
        [62, 29],
      ],
      12,
      3,
      c.body,
    );
    p.polygon(
      [
        [24, 25],
        [28, 21],
        [30, 25],
        [34, 22],
        [36, 26],
        [41, 24],
        [43, 29],
        [48, 28],
        [50, 33],
        [36, 36],
        [24, 32],
      ],
      fringe,
    );
    p.ellipse([34, 37], 13, 9.5, c.body);
    p.ellipse([30, 43], 9, 3, c.belly);
    p.patchColor = c.accent;
    for (const x of [36, 41, 46, 51]) p.line([x, 29], [x + 1, 34], 1.4, c.accent);
    p.patchColor = c.belly;
    p.ellipse([40, 41], 7, 9.5, c.body);
    taper(p, [39, 47], [37, 57], 7, 5, c.body);
    p.rect(31, 56, 11, 4, c.body);
    taper(p, [27, 35], [19, 27], 12, 10, c.body);
    p.line([24, 40], [21, 43], 1.8, c.body);
    p.polygon(
      [
        [18, 19],
        [24, 14],
        [26, 19],
        [30, 18],
        [29, 25],
        [26, 29],
      ],
      fringe,
    );
    p.polygon(
      [
        [3, 26],
        [4, 20],
        [10, 17],
        [19, 15],
        [25, 19],
        [25, 27],
        [18, 31],
        [8, 31],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 27],
        [20, 27],
        [24, 25],
        [22, 30],
        [16, 32],
        [8, 31],
      ],
      c.belly,
    );
    p.line([4, 26.5], [20, 26.5], 1, mix(c.body, INK, 0.6));
    for (const x of [6, 10, 14, 18])
      p.polygon(
        [
          [x, 27],
          [x + 2, 27],
          [x + 1, 29],
        ],
        WHITE,
      );
    p.polygon(
      [
        [13, 17],
        [20, 16],
        [19, 19],
      ],
      c.accent,
    );
    p.eye([16, 20]);
  },
};
