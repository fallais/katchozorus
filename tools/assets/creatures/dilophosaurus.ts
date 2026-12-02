import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { Point } from "../painter";
import type { CreatureArt } from "./painter";

/** Points along the upper half of an ellipse, from its left end to its right end. */
function arch(cx: number, base: number, rx: number, ry: number): Point[] {
  const points: Point[] = [];
  for (let angle = Math.PI; angle >= 0; angle -= Math.PI / 10) {
    points.push([cx + Math.cos(angle) * rx, base - Math.sin(angle) * ry]);
  }
  return points;
}

export const dilophosaurus: CreatureArt = {
  palette: { body: "#9a8a4e", accent: "#c2452d", belly: "#ddd3a0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [40, 31],
        [50, 28],
        [62, 25],
      ],
      9,
      2,
      c.body,
    );
    p.line([32, 39], [31, 57], 3, far);
    p.rect(27, 57, 7, 3, far);
    p.line([24, 35], [21, 41], 2, far);
    p.ellipse([34, 33], 11, 7, c.body);
    p.ellipse([32, 37], 8, 3, c.belly);
    p.ellipse([39, 37], 5, 8, c.body);
    taper(p, [39, 42], [37, 57], 4, 3, c.body);
    p.rect(31, 57, 9, 3, c.body);
    taper(p, [27, 32], [18, 23], 7, 5, c.body);
    p.line([26, 36], [22, 42], 2, c.body);
    // The far crest is shifted back so both of the paired crests show in profile.
    p.polygon(arch(15, 21, 4.5, 10), mix(c.accent, INK, 0.4));
    p.polygon(arch(10, 22, 4.5, 9), c.accent);
    p.polygon(
      [
        [2, 25],
        [6, 22],
        [19, 20],
        [22, 23],
        [19, 28],
        [9, 28],
        [2, 27],
      ],
      c.body,
    );
    p.eye([16, 23]);
  },
};
