import type { CreatureArt } from "./painter";
import { pillarLeg, taper } from "./parts";
import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";

const SAIL_X = 32;
const SAIL_BASE = 44;
const SAIL_HALF_WIDTH = 15;
const SAIL_HEIGHT = 22;

const sailTop = (x: number): number =>
  SAIL_BASE - Math.sqrt(Math.max(0, 1 - ((x - SAIL_X) / SAIL_HALF_WIDTH) ** 2)) * SAIL_HEIGHT;

export const edaphosaurus: CreatureArt = {
  palette: { body: "#6f7a52", accent: "#d6a862", belly: "#c8c08e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const sail: Point[] = [];
    for (let angle = 0; angle <= Math.PI; angle += Math.PI / 16) {
      sail.push([
        SAIL_X + Math.cos(angle) * SAIL_HALF_WIDTH,
        SAIL_BASE - Math.sin(angle) * SAIL_HEIGHT,
      ]);
    }
    p.polygon(sail, c.accent);
    const spine = mix(c.accent, INK, 0.45);
    for (let x = 21; x <= 43; x += 4) {
      const top = sailTop(x);
      p.line([x, SAIL_BASE], [x, top + 1], 1.2, spine);
      let side = x % 8 === 1 ? 1 : -1;
      for (let y = SAIL_BASE - 5; y > top + 3; y -= 5) {
        p.line([x, y], [x + side * 2, y - 0.5], 1, spine);
        side = -side;
      }
    }
    taper(p, [46, 48], [62, 55], 6, 2, c.body);
    pillarLeg(p, 21, 50, 4, far);
    pillarLeg(p, 41, 50, 4, far);
    p.ellipse([33, 49], 16, 8, c.body);
    p.ellipse([32, 54], 12, 2.5, c.belly);
    pillarLeg(p, 16, 51, 5, c.body);
    pillarLeg(p, 44, 51, 5, c.body);
    taper(p, [20, 47], [13, 48], 7, 5, c.body);
    p.polygon(
      [
        [5, 49],
        [8, 45],
        [14, 44],
        [16, 48],
        [14, 52],
        [7, 52],
      ],
      c.body,
    );
    p.eye([11, 47]);
  },
};
