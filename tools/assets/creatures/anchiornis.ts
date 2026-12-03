import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix, type Rgba } from "../pixelImage";
import type { CreatureArt, CreaturePainter } from "./painter";

/**
 * A feathered limb: vanes trailing from a bone, the trailing edge notched between feathers. A
 * pale streak runs down each feather, the black-and-white barring its fossil pigments show.
 */
function featheredLimb(
  p: CreaturePainter,
  from: Point,
  to: Point,
  feathers: number,
  width: number,
  vane: Rgba,
  streak: Rgba,
): void {
  const [sx, sy] = from;
  const [tx, ty] = to;
  const length = Math.hypot(tx - sx, ty - sy) || 1;
  const nx = (sy - ty) / length;
  const ny = (tx - sx) / length;
  const reachAt = (t: number) => width * (0.55 + 0.45 * Math.sin(Math.PI * Math.min(1, t * 1.3)));
  const along = (t: number, out: number): Point => [
    sx + (tx - sx) * t + nx * out,
    sy + (ty - sy) * t + ny * out,
  ];
  const trailing: Point[] = [];
  for (let i = 0; i <= feathers; i += 1) {
    const t = i / feathers;
    trailing.push(along(t, reachAt(t)));
    if (i < feathers) {
      const notch = (i + 0.5) / feathers;
      trailing.push(along(notch, reachAt(notch) * 0.65));
    }
  }
  p.polygon([from, to, ...trailing.reverse()], vane);
  for (let i = 0; i < feathers; i += 1) {
    const t = (i + 0.5) / feathers;
    const reach = reachAt(t);
    p.line(along(t + 0.02, reach * 0.3), along(t - 0.02, reach * 0.8), 1.6, streak);
  }
}

export const anchiornis: CreatureArt = {
  palette: { body: "#6a6a6e", accent: "#c8442a", belly: "#d8d8d4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const black = mix(INK, c.body, 0.35);
    const farBlack = mix(INK, c.body, 0.05);
    const farWhite = mix(WHITE, INK, 0.3);
    featheredLimb(p, [34, 37], [57, 19], 5, 10, farBlack, farWhite);
    p.line([34, 37], [57, 19], 1.5, far);
    featheredLimb(p, [40, 57], [41, 45], 3, 8, farBlack, farWhite);
    p.line([41, 45], [40, 57], 1.5, far);
    p.rect(36, 57, 6, 2, far);
    const tail: Point[] = [];
    const tailEdge: Point[] = [];
    for (let i = 0; i <= 6; i += 1) {
      const t = i / 6;
      const x = 39 + 23 * t;
      const y = 40 - 5 * t;
      const w = 1.8 + 2.6 * Math.sin(Math.PI * Math.min(1, t * 0.6 + 0.2));
      tail.push([x, y - w]);
      tailEdge.push([x, y + w]);
    }
    p.polygon([...tail, ...tailEdge.reverse()], black);
    for (let i = 1; i <= 5; i += 1) {
      const t = i / 6;
      const x = 39 + 23 * t;
      const y = 40 - 5 * t;
      p.line([x - 2, y - 0.4], [x + 0.5, y - 3], 1, WHITE);
      p.line([x - 2, y + 0.4], [x + 0.5, y + 3], 1, WHITE);
    }
    p.line([38, 40], [60, 35.5], 1.2, c.body);
    p.ellipse([31, 41], 10, 6.5, c.body);
    p.ellipse([28, 44], 7, 2.5, c.belly);
    featheredLimb(p, [34, 57], [36, 45], 3, 9, black, WHITE);
    p.ellipse([36, 44], 4.5, 5, c.body);
    p.line([36, 46], [34, 57], 1.6, c.body);
    p.rect(29, 57, 7, 2, c.body);
    featheredLimb(p, [26, 38], [42, 14], 5, 14, black, WHITE);
    p.line([26, 38], [42, 14], 2, c.body);
    p.polygon(
      [
        [21, 39],
        [17, 32],
        [14, 28],
        [21, 26],
        [25, 32],
        [28, 39],
      ],
      c.body,
    );
    p.polygon(
      [
        [12, 25],
        [16, 20],
        [26, 18],
        [21, 22],
        [27, 23],
        [21, 26],
        [16, 29],
      ],
      c.accent,
    );
    p.ellipse([16, 28], 5, 4, c.body);
    p.polygon(
      [
        [12, 26.5],
        [5, 29.5],
        [12, 31],
      ],
      mix(c.body, INK, 0.5),
    );
    p.ellipse([17, 31], 3, 1.2, c.belly);
    p.eye([15, 27]);
  },
};
