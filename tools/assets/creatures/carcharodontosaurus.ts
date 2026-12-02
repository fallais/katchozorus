import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const carcharodontosaurus: CreatureArt = {
  palette: { body: "#7b4b38", accent: "#3a2a26", belly: "#d6bc98" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const tooth = mix(WHITE, c.belly, 0.2);
    p.ellipse([42, 38], 6, 9, far);
    taper(p, [43, 44], [46, 57], 5, 4, far);
    p.rect(42, 57, 9, 3, far);
    p.polygon(
      [
        [38, 27],
        [50, 24],
        [62, 21],
        [62, 25],
        [50, 32],
        [42, 38],
      ],
      c.body,
    );
    p.ellipse([31, 33], 14, 9, c.body);
    p.ellipse([29, 38], 10, 3, c.belly);
    for (const x of [28, 34, 40]) {
      p.polygon(
        [
          [x - 1, 25],
          [x + 2, 25],
          [x + 3, 31],
        ],
        c.accent,
      );
    }
    p.ellipse([37, 39], 7, 10, c.body);
    taper(p, [37, 45], [35, 57], 6, 4, c.body);
    p.rect(30, 57, 10, 3, c.body);
    taper(p, [22, 37], [19, 42], 3, 2, c.body);
    p.polygon(
      [
        [16, 28],
        [22, 20],
        [28, 26],
        [26, 36],
      ],
      c.body,
    );
    p.polygon(
      [
        [5, 31],
        [22, 29],
        [25, 36],
        [9, 37],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 28],
        [23, 27],
        [22, 32],
        [6, 33],
      ],
      mix(c.accent, c.body, 0.3),
    );
    p.polygon(
      [
        [2, 22],
        [8, 18],
        [18, 15],
        [25, 18],
        [26, 26],
        [22, 28],
        [2, 28],
      ],
      c.body,
    );
    for (const x of [5, 9, 13, 17]) {
      p.polygon(
        [
          [x, 28],
          [x + 1.2, 31.5],
          [x + 2.4, 28],
        ],
        tooth,
      );
    }
    for (const x of [8, 12, 16]) {
      p.polygon(
        [
          [x, 33],
          [x + 1.2, 30],
          [x + 2.4, 33],
        ],
        tooth,
      );
    }
    p.eye([19, 19]);
  },
};
