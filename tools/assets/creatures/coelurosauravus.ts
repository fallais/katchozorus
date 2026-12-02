import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import type { Point } from "../painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const WING_ROOT_FROM = 18;
const WING_ROOT_STEP = 4.5;
const WING_SPAN = 17;
const STRUTS = 6;

/** Rod tips sweep back and shorten towards the hips, giving the wing its scalloped fan. */
function struts(root: number, direction: 1 | -1): (readonly [base: Point, tip: Point])[] {
  const rods: (readonly [Point, Point])[] = [];
  for (let i = 0; i < STRUTS; i += 1) {
    const t = i / (STRUTS - 1);
    const x = WING_ROOT_FROM + i * WING_ROOT_STEP;
    const reach = WING_SPAN * (1 - 0.6 * t * t);
    rods.push([
      [x, root],
      [x + 4 + 3 * t, root + direction * reach],
    ]);
  }
  return rods;
}

function membrane(rods: readonly (readonly [Point, Point])[]): Point[] {
  const first = rods[0];
  const last = rods[rods.length - 1];
  if (first === undefined || last === undefined) return [];
  return [first[0], ...rods.map(([, tip]) => tip), [last[0][0] + 3, last[0][1]]];
}

export const coelurosauravus: CreatureArt = {
  palette: { body: "#5f6e3a", accent: "#3d3424", belly: "#e2a44e" },
  draw: (p, c) => {
    const farRods = struts(39, -1);
    const nearRods = struts(42, 1);
    const rod = mix(c.belly, INK, 0.45);
    p.polygon(membrane(farRods), c.belly);
    p.polygon(membrane(nearRods), c.belly);
    for (const [base, tip] of [...farRods, ...nearRods]) p.line(base, tip, 1, rod);
    curve(
      p,
      [
        [40, 41],
        [50, 42],
        [62, 46],
      ],
      4,
      1.5,
      c.body,
    );
    taper(p, [22, 42], [18, 48], 2, 2, c.body);
    taper(p, [40, 42], [43, 48], 2, 2, c.body);
    p.ellipse([30, 40.5], 12, 3.5, c.body);
    for (const [x, y, dx, dy] of [
      [17, 37, -1, -7],
      [19, 38, 2, -7],
      [20, 40, 5, -4],
    ] as const) {
      p.polygon(
        [
          [x - 1.5, y],
          [x + dx, y + dy],
          [x + 1.5, y + 1],
        ],
        c.accent,
      );
    }
    p.ellipse([12, 40], 6, 3.5, c.body);
    p.eye([10, 39]);
  },
};
