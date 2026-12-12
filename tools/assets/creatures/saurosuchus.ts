import { curve } from "./parts";
import type { CreatureArt, CreaturePainter } from "./painter";
import type { Point } from "../painter";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";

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

export const saurosuchus: CreatureArt = {
  palette: { body: "#6e5a4e", accent: "#a8452e", belly: "#cdb89a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [46, 33],
        [55, 36],
        [62, 43],
      ],
      12,
      2,
      c.body,
    );
    leg(p, [24, 40], [22, 49], 5, 19, far);
    leg(p, [47, 38], [50, 48], 6, 44, far);
    p.ellipse([29, 36], 11, 8, c.body);
    p.ellipse([41, 34], 11, 8, c.body);
    p.ellipse([34, 41], 11, 2.5, c.belly);
    for (let x = 23; x <= 55; x += 4) {
      const y = 28 - Math.min(x - 23, 16) * 0.2 + Math.max(0, x - 47) * 0.7;
      p.rect(x - 1.5, y - 1, 3, 3, c.accent);
    }
    p.ellipse([44, 38], 6, 9, c.body);
    leg(p, [44, 45], [47, 50], 6, 40, c.body);
    leg(p, [29, 42], [27, 50], 5.5, 24, c.body);
    p.line([25, 34], [19, 31], 10, c.body);
    p.polygon(
      [
        [1, 34],
        [3, 27],
        [12, 22],
        [20, 21],
        [25, 26],
        [25, 36],
        [17, 40],
        [3, 38],
      ],
      c.body,
    );
    p.line([3, 35], [19, 36], 1, mix(c.body, INK, 0.45));
    for (const x of [6, 10, 14]) {
      p.polygon(
        [
          [x, 35],
          [x + 1, 38],
          [x + 2, 35],
        ],
        c.belly,
      );
    }
    p.line([12, 23], [21, 22], 1, c.accent);
    p.eye([17, 26]);
  },
};
