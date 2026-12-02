import type { CreatureArt, Colors, CreaturePainter } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";
import type { Point } from "../painter";

const claw = (p: CreaturePainter, base: Point, joint: Point, color: Rgba): void => {
  const [jx, jy] = joint;
  taper(p, base, joint, 4, 3, color);
  p.polygon(
    [
      [jx + 1, jy - 1],
      [jx - 3, jy - 5],
      [jx - 8, jy - 7],
      [jx - 4, jy - 3],
      [jx, jy + 1],
    ],
    color,
  );
  p.polygon(
    [
      [jx + 1, jy],
      [jx - 4, jy + 2],
      [jx - 8, jy + 1],
      [jx - 3, jy + 4],
      [jx + 1, jy + 3],
    ],
    color,
  );
  p.ellipse(joint, 2.5, 2.5, color);
};

const paddle = (p: CreaturePainter, c: Colors, from: Point, to: Point, color: Rgba): void => {
  taper(p, from, to, 3, 2, color);
  p.ellipse(to, 4, 2.5, mix(c.accent, INK, color === c.body ? 0 : 0.3));
};

export const pterygotus: CreatureArt = {
  palette: { body: "#8c5b3c", accent: "#c98f4f", belly: "#dcb487" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    paddle(p, c, [30, 38], [40, 29], far);
    claw(p, [20, 37], [11, 32], far);
    p.ellipse([58, 42], 5, 5.5, c.accent);
    p.line([54, 42], [62, 42], 1, mix(c.accent, INK, 0.3));
    curve(
      p,
      [
        [24, 40],
        [40, 41],
        [55, 42],
      ],
      13,
      5,
      c.body,
    );
    p.ellipse([40, 44], 13, 1.5, c.belly);
    for (let x = 31; x <= 51; x += 4) {
      const half = 6 - (x - 24) * 0.13;
      p.line([x, 41 - half], [x, 41 + half], 1, mix(c.body, INK, 0.3));
    }
    for (const [from, to] of [
      [
        [20, 44],
        [16, 52],
      ],
      [
        [23, 45],
        [21, 53],
      ],
      [
        [26, 45],
        [27, 53],
      ],
    ] as const) {
      p.line(from, to, 1.5, far);
    }
    paddle(p, c, [30, 44], [40, 53], c.body);
    p.ellipse([22, 40], 8, 7, c.body);
    p.ellipse([21, 44], 5, 2, c.belly);
    claw(p, [18, 42], [10, 42], c.body);
    p.eye([18, 36]);
  },
};
