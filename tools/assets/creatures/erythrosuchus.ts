import type { CreatureArt, CreaturePainter } from "./painter";
import { curve } from "./parts";
import type { Point } from "../painter";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";

/** A sprawling leg: the knee juts out sideways before the foot comes down. */
const leg = (
  p: CreaturePainter,
  hip: Point,
  knee: Point,
  width: number,
  footX: number,
  color: Rgba,
): void => {
  p.line(hip, knee, width, color);
  p.line(knee, [footX + 4, 57], width - 1, color);
  p.rect(footX, 57, 9, 3, color);
};

export const erythrosuchus: CreatureArt = {
  palette: { body: "#a84a32", accent: "#5a2a1e", belly: "#e0b48a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [48, 38],
        [56, 42],
        [63, 50],
      ],
      11,
      2,
      c.body,
    );
    leg(p, [30, 43], [27, 50], 6, 22, far);
    leg(p, [48, 42], [52, 50], 6, 46, far);
    p.ellipse([39, 39], 13, 9, c.body);
    p.ellipse([37, 45], 10, 2.5, c.belly);
    for (let x = 31; x <= 53; x += 5)
      p.rect(x - 1.5, 30 + Math.max(0, x - 44) * 0.6, 3, 2, c.accent);
    leg(p, [45, 44], [49, 51], 7, 42, c.body);
    leg(p, [33, 45], [30, 51], 6.5, 25, c.body);
    p.line([29, 37], [23, 34], 12, c.body);
    p.polygon(
      [
        [0, 37],
        [1, 29],
        [8, 22],
        [19, 20],
        [27, 25],
        [28, 37],
        [20, 43],
        [4, 42],
      ],
      c.body,
    );
    p.line([1, 37], [21, 38], 1, mix(c.body, INK, 0.5));
    for (const x of [4, 8, 12, 16]) {
      p.polygon(
        [
          [x, 37],
          [x + 1, 40],
          [x + 2, 37],
        ],
        c.belly,
      );
    }
    p.polygon(
      [
        [8, 26],
        [14, 23],
        [13, 28],
      ],
      c.accent,
    );
    p.line([10, 22], [22, 21], 1.5, c.accent);
    p.eye([19, 25]);
  },
};
