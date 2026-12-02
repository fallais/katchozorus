import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix, type Rgba } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt, CreaturePainter } from "./painter";

/** A long claw that curves backwards towards its tip, like a scythe blade. */
function scythe(
  p: CreaturePainter,
  base: Point,
  tip: Point,
  bend: number,
  width: number,
  color: Rgba,
): void {
  const dx = tip[0] - base[0];
  const dy = tip[1] - base[1];
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  const front: Point[] = [];
  const back: Point[] = [];
  for (let step = 0; step <= 8; step += 1) {
    const t = step / 8;
    const offset = bend * (t * t - t);
    const half = (width * (1 - t)) / 2 + 0.2;
    const x = base[0] + dx * t + nx * offset;
    const y = base[1] + dy * t + ny * offset;
    front.push([x + nx * half, y + ny * half]);
    back.unshift([x - nx * half, y - ny * half]);
  }
  p.polygon([...front, ...back], color);
}

export const therizinosaurus: CreatureArt = {
  palette: { body: "#8b7a5a", accent: "#4f4232", belly: "#d4c49c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const claw = mix(c.belly, WHITE, 0.4);
    taper(p, [34, 44], [31, 58], 7, 5, far);
    p.rect(26, 57, 9, 3, far);
    taper(p, [31, 30], [27, 39], 4, 3, far);
    scythe(p, [27, 39], [24, 53], 4, 3, mix(claw, INK, 0.3));
    taper(p, [44, 44], [60, 50], 9, 2, c.body);
    p.ellipse([37, 39], 12, 14, c.body);
    p.ellipse([35, 44], 8, 7, c.belly);
    p.ellipse([42, 46], 6, 7, c.body);
    taper(p, [42, 50], [41, 58], 6, 5, c.body);
    p.rect(35, 57, 10, 3, c.body);
    p.polygon(
      [
        [26, 30],
        [19, 13],
        [24, 11],
        [33, 28],
        [33, 34],
      ],
      c.body,
    );
    p.polygon(
      [
        [28, 30],
        [20, 38],
        [17, 45],
        [20, 44],
        [22, 47],
        [24, 42],
        [27, 44],
        [31, 36],
      ],
      c.accent,
    );
    taper(p, [29, 30], [21, 40], 5, 3, c.body);
    scythe(p, [19, 40], [7, 51], 5, 3.5, claw);
    scythe(p, [21, 41], [12, 55], 5, 3.5, claw);
    scythe(p, [22, 41], [18, 57], 4, 3, claw);
    p.ellipse([20, 12], 5, 4, c.body);
    p.polygon(
      [
        [11, 14],
        [17, 10],
        [18, 15],
      ],
      mix(c.belly, INK, 0.3),
    );
    p.eye([20, 11]);
  },
};
