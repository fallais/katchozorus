import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const spinosaurus: CreatureArt = {
  palette: { body: "#5d6e6a", accent: "#c4673f", belly: "#d8cfb2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const claw = mix(c.belly, INK, 0.2);
    p.ellipse([42, 46], 5, 7, far);
    taper(p, [42, 50], [44, 57], 4, 3, far);
    p.rect(40, 57, 8, 3, far);
    const sail: Point[] = [[18, 38]];
    for (let x = 18; x <= 48; x += 2) {
      const t = (x - 18) / 30;
      sail.push([x, 34 - Math.sin(t * Math.PI) * 26 - t * 2]);
    }
    sail.push([48, 38]);
    p.polygon(sail, c.accent);
    for (let x = 22; x <= 44; x += 5) {
      const t = (x - 18) / 30;
      p.line([x, 36], [x, 36 - Math.sin(t * Math.PI) * 24 - t * 2], 1, mix(c.accent, INK, 0.3));
    }
    p.polygon(
      [
        [42, 36],
        [52, 34],
        [58, 30],
        [62, 31],
        [62, 46],
        [56, 47],
        [50, 44],
        [42, 46],
      ],
      c.body,
    );
    p.ellipse([31, 41], 15, 8, c.body);
    p.ellipse([29, 46], 11, 2.5, c.belly);
    p.ellipse([37, 45], 6, 7, c.body);
    taper(p, [37, 49], [35, 57], 5, 4, c.body);
    p.rect(31, 57, 9, 3, c.body);
    p.polygon(
      [
        [12, 34],
        [18, 28],
        [24, 34],
        [22, 42],
      ],
      c.body,
    );
    taper(p, [20, 42], [16, 49], 3, 2, c.body);
    p.polygon(
      [
        [16, 48],
        [12, 50],
        [15, 51],
      ],
      claw,
    );
    p.polygon(
      [
        [2, 31],
        [12, 27],
        [18, 25],
        [21, 29],
        [19, 34],
        [2, 33],
      ],
      c.body,
    );
    p.eye([16, 28]);
  },
};
