import type { CreatureArt } from "./painter";
import type { Point } from "../painter";

export const dimetrodon: CreatureArt = {
  draw: (p, c) => {
    const sail: Point[] = [];
    for (let angle = 0; angle <= Math.PI; angle += Math.PI / 16) {
      sail.push([32 + Math.cos(angle) * 16, 46 - Math.sin(angle) * 18]);
    }
    p.polygon(sail, c.accent);
    for (let x = 20; x <= 44; x += 5)
      p.line([x, 46], [x, 46 - Math.sqrt(1 - ((x - 32) / 16) ** 2) * 17], 1, c.body);
    p.line([46, 50], [62, 54], 3, c.body);
    for (const [from, to] of [
      [
        [20, 50],
        [16, 58],
      ],
      [
        [26, 51],
        [28, 58],
      ],
      [
        [38, 51],
        [36, 58],
      ],
      [
        [44, 50],
        [48, 58],
      ],
    ] as const) {
      p.line(from, to, 3, c.body);
    }
    p.ellipse([32, 49], 17, 6, c.body);
    p.ellipse([30, 52], 12, 2, c.belly);
    p.ellipse([10, 48], 7, 5, c.body);
    p.eye([9, 46]);
  },
};
