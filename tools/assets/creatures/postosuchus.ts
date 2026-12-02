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
  p.line(knee, [footX + 3, 57], width - 1, color);
  p.rect(footX, 57, 8, 3, color);
};

export const postosuchus: CreatureArt = {
  palette: { body: "#80604a", accent: "#4a3628", belly: "#d9c09a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [48, 33],
        [56, 37],
        [62, 45],
      ],
      11,
      2,
      c.body,
    );
    leg(p, [22, 40], [20, 49], 4.5, 18, far);
    leg(p, [48, 38], [51, 48], 5.5, 45, far);
    p.ellipse([28, 37], 10, 7, c.body);
    p.ellipse([40, 34], 11, 8, c.body);
    p.ellipse([33, 41], 10, 2.5, c.belly);
    for (let x = 24; x <= 54; x += 5) {
      const y = 31 - Math.min(x - 24, 16) * 0.3 + Math.max(0, x - 48) * 0.6;
      p.rect(x - 2, y - 2, 4, 3, c.accent);
    }
    p.ellipse([44, 38], 6, 9, c.body);
    leg(p, [44, 45], [47, 50], 5.5, 41, c.body);
    leg(p, [28, 42], [26, 50], 5, 24, c.body);
    p.line([24, 35], [18, 32], 9, c.body);
    p.polygon(
      [
        [2, 32],
        [6, 27],
        [16, 23],
        [22, 26],
        [23, 35],
        [16, 39],
        [3, 36],
      ],
      c.body,
    );
    p.line([3, 34], [17, 35], 1, c.accent);
    p.polygon(
      [
        [5, 34],
        [6, 37],
        [8, 34],
      ],
      c.belly,
    );
    p.eye([16, 27]);
  },
};
