import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { Point } from "../painter";
import { curve } from "./parts";
import type { CreatureArt, CreaturePainter } from "./painter";
import type { Rgba } from "../pixelImage";

/** A slender, leaf-shaped lobe fin reaching back and down from its root on the body. */
function paddle(p: CreaturePainter, root: Point, tip: Point, color: Rgba): void {
  curve(p, [root, [(root[0] + tip[0]) / 2 - 1, (root[1] + tip[1]) / 2 + 1], tip], 4, 1.5, color);
}

/** A heavy lungfish resting on the mud on its paddle fins, its body narrowing into a fringed tail. */
export const ceratodus: CreatureArt = {
  palette: { body: "#6a6a48", accent: "#8a5a3a", belly: "#c8bc8a" },
  draw: (p, c) => {
    const fin = mix(c.accent, c.belly, 0.3);
    const farFin = mix(fin, INK, 0.3);
    paddle(p, [24, 55], [33, 60], farFin);
    paddle(p, [44, 54], [51, 59], farFin);
    p.polygon(
      [
        [30, 37],
        [46, 39],
        [64, 50],
        [46, 60],
        [32, 59],
      ],
      fin,
    );
    for (let x = 36; x <= 58; x += 4) {
      const reach = 10 - (x - 36) * 0.35;
      p.line([x, 49 - reach * 0.4], [x + 2, 49 - reach], 0.8, mix(fin, INK, 0.25));
      p.line([x, 52 + reach * 0.3], [x + 2, 52 + reach * 0.8], 0.8, mix(fin, INK, 0.25));
    }
    p.polygon(
      [
        [3, 50],
        [7, 42],
        [17, 37],
        [30, 38],
        [40, 42],
        [60, 49.5],
        [60, 50.5],
        [40, 55],
        [30, 58],
        [14, 59],
        [5, 56],
      ],
      c.body,
    );
    p.ellipse([22, 56], 14, 2.5, c.belly);
    const scale = mix(c.body, INK, 0.16);
    for (let x = 20; x <= 44; x += 5) {
      const shrink = (x - 20) / 6;
      for (const y of [42 + shrink, 47 + shrink / 2, 52] as const) {
        p.line([x, y], [x + 2, y + 2], 1, scale);
      }
    }
    p.line([15, 39], [14, 56], 1, mix(c.body, INK, 0.35));
    paddle(p, [18, 53], [10, 60], fin);
    paddle(p, [38, 54], [43, 60], fin);
    p.line([3, 51], [11, 52], 1, mix(c.body, INK, 0.5));
    p.ellipse([5, 46], 1, 1, mix(c.body, INK, 0.4));
    p.eye([10, 45]);
  },
};
