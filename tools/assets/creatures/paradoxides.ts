import type { CreatureArt } from "./painter";
import { taper } from "./parts";
import type { Point } from "../painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const CENTER_Y = 45;

const headShield = (): Point[] => {
  const points: Point[] = [];
  for (let angle = -Math.PI / 2; angle <= Math.PI / 2; angle += Math.PI / 20) {
    points.push([21 - Math.cos(angle) * 15, CENTER_Y + Math.sin(angle) * 12]);
  }
  return points;
};

export const paradoxides: CreatureArt = {
  palette: { body: "#7c6a56", accent: "#a88a64", belly: "#c9b28c" },
  draw: (p, c) => {
    const shade = mix(c.body, INK, 0.3);
    for (let x = 22; x <= 50; x += 4) {
      p.line([x, 52], [x - 2, 60], 2, shade);
    }
    taper(p, [18, 36], [54, 28], 5, 1, shade);
    for (let x = 24; x <= 52; x += 3) {
      const spread = 9 - (x - 24) * 0.1;
      p.polygon(
        [
          [x - 1, CENTER_Y - spread + 1],
          [x + 2, CENTER_Y - spread + 1],
          [x + 5, CENTER_Y - spread - 3],
        ],
        shade,
      );
      p.polygon(
        [
          [x - 1, CENTER_Y + spread - 1],
          [x + 2, CENTER_Y + spread - 1],
          [x + 5, CENTER_Y + spread + 3],
        ],
        c.body,
      );
    }
    p.ellipse([38, CENTER_Y], 18, 9, c.body);
    p.ellipse([56, CENTER_Y], 4, 3.5, c.body);
    p.ellipse([39, CENTER_Y], 18, 3.5, c.accent);
    for (let x = 24; x <= 54; x += 3) {
      const half = Math.sqrt(Math.max(0, 1 - ((x - 38) / 19) ** 2)) * 9;
      p.line([x, CENTER_Y - half], [x, CENTER_Y + half], 1, mix(c.body, INK, 0.2));
    }
    p.ellipse([38, CENTER_Y + 5], 14, 1.5, c.belly);
    taper(p, [18, 55], [56, 59], 5, 1, c.body);
    p.polygon(headShield(), c.body);
    p.ellipse([13, CENTER_Y], 7, 5, c.accent);
    p.ellipse([19, 39], 2.5, 1.5, shade);
    p.eye([19, 51]);
  },
};
