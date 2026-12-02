import type { CreatureArt, CreaturePainter } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";
import type { Point } from "../painter";

const spikedClaw = (
  p: CreaturePainter,
  base: Point,
  joint: Point,
  color: Rgba,
  spines: Rgba,
): void => {
  const [jx, jy] = joint;
  taper(p, base, joint, 5, 4, color);
  for (const dy of [-1, 1] as const) {
    const opening = dy * 4;
    for (let i = 1; i <= 3; i += 1) {
      const x = jx - i * 3;
      const y = jy + (opening * i) / 4 - dy;
      p.polygon(
        [
          [x - 1, y],
          [x + 0.5, y - dy * 2.5],
          [x + 1.5, y],
        ],
        spines,
      );
    }
    p.polygon(
      [
        [jx + 1, jy],
        [jx - 6, jy + opening + dy],
        [jx - 12, jy + opening - dy],
        [jx - 6, jy + opening - dy * 1.5],
        [jx, jy - dy * 2],
      ],
      color,
    );
  }
  p.ellipse(joint, 3, 3, color);
};

export const jaekelopterus: CreatureArt = {
  palette: { body: "#5e4858", accent: "#b9683f", belly: "#a98d96" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    taper(p, [30, 36], [38, 26], 3, 2, far);
    p.ellipse([39, 25], 4, 2.5, mix(c.accent, INK, 0.3));
    spikedClaw(p, [22, 34], [15, 28], far, mix(c.accent, INK, 0.3));
    p.polygon(
      [
        [52, 38],
        [62, 33],
        [54, 43],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [24, 40],
        [40, 41],
        [54, 39],
      ],
      17,
      7,
      c.body,
    );
    p.ellipse([40, 45], 13, 2, c.belly);
    for (let x = 31; x <= 50; x += 4) {
      const half = 8 - (x - 24) * 0.16;
      p.line([x, 41 - half], [x, 41 + half], 1, mix(c.body, INK, 0.3));
    }
    for (const [from, to] of [
      [
        [20, 45],
        [16, 54],
      ],
      [
        [23, 46],
        [21, 55],
      ],
      [
        [26, 46],
        [27, 55],
      ],
    ] as const) {
      p.line(from, to, 2, far);
    }
    taper(p, [30, 45], [40, 54], 3, 2, c.body);
    p.ellipse([40, 54], 4.5, 2.5, c.accent);
    p.ellipse([22, 40], 9, 8, c.body);
    p.ellipse([21, 45], 6, 2, c.belly);
    spikedClaw(p, [18, 42], [14, 44], c.body, c.accent);
    p.eye([18, 35]);
  },
};
