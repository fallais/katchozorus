import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const SEGMENT_STEP = 4;
const centerY = (x: number): number => 50 + Math.sin(x / 7) * 1.5;

export const arthropleura: CreatureArt = {
  palette: { body: "#5c4634", accent: "#a8743e", belly: "#c99a62" },
  draw: (p, c) => {
    const leg = mix(c.body, INK, 0.3);
    for (let x = 10; x <= 58; x += 2) {
      const y = centerY(x);
      p.line([x, y + 3], [x - 2, 59], 1.5, leg);
    }
    for (let x = 59; x >= 10; x -= SEGMENT_STEP) {
      const y = centerY(x);
      p.ellipse([x, y], 3.6, 6, c.body);
      p.ellipse([x, y - 4], 2.4, 1.6, c.accent);
      p.ellipse([x, y + 1], 1.6, 1.4, c.belly);
    }
    p.line([6, 47], [3, 42], 1.2, c.accent);
    p.line([5, 48], [2, 46], 1.2, c.accent);
    p.ellipse([7, 51], 4, 4, c.body);
    p.eye([5, 50]);
  },
};
