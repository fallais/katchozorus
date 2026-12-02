import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const carnotaurus: CreatureArt = {
  palette: { body: "#9a5a3c", accent: "#5e3326", belly: "#dcb98e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [40, 23],
        [62, 23],
        [62, 26],
        [44, 36],
      ],
      c.body,
    );
    taper(p, [32, 36], [30, 48], 7, 4, far);
    taper(p, [30, 48], [33, 57], 4, 3, far);
    p.rect(27, 57, 8, 3, far);
    p.ellipse([32, 30], 14, 9, c.body);
    p.ellipse([30, 35], 10, 3, c.belly);
    for (const [x, y] of [
      [24, 25],
      [30, 23],
      [36, 23],
      [42, 25],
      [27, 28],
      [33, 27],
      [39, 28],
    ] as const) {
      p.ellipse([x, y], 1.3, 1.3, c.accent);
    }
    p.ellipse([38, 36], 7, 9, c.body);
    taper(p, [38, 42], [36, 52], 7, 4, c.body);
    taper(p, [36, 52], [39, 57], 4, 3, c.body);
    p.rect(33, 57, 10, 3, c.body);
    taper(p, [24, 28], [14, 22], 9, 8, c.body);
    p.line([20, 34], [18, 37], 2, c.body);
    p.polygon(
      [
        [4, 22],
        [9, 16],
        [18, 15],
        [19, 27],
        [10, 30],
        [4, 28],
      ],
      c.body,
    );
    p.polygon(
      [
        [5, 26],
        [16, 26],
        [10, 29],
      ],
      c.belly,
    );
    p.line([4, 26], [14, 26], 1, mix(c.body, INK, 0.5));
    p.polygon(
      [
        [14, 16],
        [17, 11],
        [21, 9],
        [19, 13],
        [19, 17],
      ],
      mix(c.accent, INK, 0.3),
    );
    p.polygon(
      [
        [9, 17],
        [11, 11],
        [16, 8],
        [14, 13],
        [15, 17],
      ],
      c.accent,
    );
    p.eye([12, 19]);
  },
};
