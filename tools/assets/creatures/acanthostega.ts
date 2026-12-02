import type { CreatureArt, CreaturePainter } from "./painter";
import { taper } from "./parts";
import { INK } from "../palette";
import { mix, type Rgba } from "../pixelImage";
import type { Point } from "../painter";

const limb = (p: CreaturePainter, shoulder: Point, elbow: Point, color: Rgba): void => {
  taper(p, shoulder, elbow, 5, 4, color);
  taper(p, elbow, [elbow[0] + 1, 58], 4, 3, color);
  for (let i = 0; i < 4; i += 1) {
    const x = elbow[0] - 3 + i * 2.2;
    p.line([elbow[0] + 1, 57], [x, 60], 1.2, color);
  }
};

export const acanthostega: CreatureArt = {
  palette: { body: "#6b8a6e", accent: "#cfa94c", belly: "#c4d2ab" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    limb(p, [22, 46], [18, 50], far);
    limb(p, [42, 47], [46, 51], far);
    const fin: Point[] = [];
    for (let x = 34; x <= 62; x += 2) {
      fin.push([x, 46 - Math.sin((Math.PI * (x - 34)) / 29) * 9]);
    }
    for (let x = 62; x >= 34; x -= 2) {
      fin.push([x, 49 + Math.sin((Math.PI * (x - 34)) / 29) * 8]);
    }
    p.polygon(fin, c.accent);
    for (let x = 40; x <= 58; x += 4) {
      p.line([x, 45], [x + 1, 39], 0.8, mix(c.accent, INK, 0.3));
      p.line([x, 50], [x + 1, 55], 0.8, mix(c.accent, INK, 0.3));
    }
    p.polygon(
      [
        [14, 41],
        [30, 42],
        [46, 44],
        [62, 47],
        [62, 48],
        [46, 51],
        [30, 53],
        [14, 52],
      ],
      c.body,
    );
    p.ellipse([28, 51], 12, 1.5, c.belly);
    limb(p, [24, 49], [20, 53], c.body);
    limb(p, [44, 49], [48, 53], c.body);
    p.polygon(
      [
        [2, 46],
        [8, 41],
        [18, 41],
        [20, 47],
        [16, 51],
        [4, 50],
      ],
      c.body,
    );
    p.line([2, 47.5], [13, 48.5], 1, INK);
    p.ellipse([10, 49.5], 5, 1, c.belly);
    p.ellipse([12, 41.5], 2.5, 2, c.body);
    p.eye([12, 41.5]);
  },
};
