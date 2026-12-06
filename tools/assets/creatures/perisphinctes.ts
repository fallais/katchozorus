import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { Point } from "../painter";
import { curve } from "./parts";
import type { CreatureArt } from "./painter";

const CENTER: Point = [38, 36];
const SHELL_RADIUS = 17;

/** A point on the shell's coil, `turns` whole turns in from the rim, at `angle` radians. */
function coil(angle: number, turns: number): Point {
  const radius = SHELL_RADIUS * (1 - 0.3 * (turns + angle / (2 * Math.PI)));
  return [CENTER[0] + Math.cos(angle) * radius, CENTER[1] + Math.sin(angle) * radius];
}

/** A coiled, finely ribbed shell, with tentacles and a large eye reaching out of its mouth. */
export const perisphinctes: CreatureArt = {
  palette: { body: "#d6b48a", accent: "#8a5a3c", belly: "#f0e2c4" },
  draw: (p, c) => {
    const tentacle = mix(c.accent, c.belly, 0.4);
    const farTentacle = mix(tentacle, INK, 0.3);
    for (const path of [
      [
        [20, 44],
        [12, 42],
        [6, 45],
      ],
      [
        [21, 48],
        [13, 50],
        [9, 55],
      ],
    ] as const) {
      curve(p, path, 3, 1.5, farTentacle);
    }
    p.ellipse(CENTER, SHELL_RADIUS, SHELL_RADIUS, c.body);
    p.ellipse([CENTER[0] + 2, CENTER[1] + 6], SHELL_RADIUS - 5, SHELL_RADIUS - 9, c.belly);
    const rib = mix(c.accent, c.body, 0.25);
    for (let step = 0; step < 22; step += 1) {
      const angle = (step / 22) * 2 * Math.PI;
      p.line(coil(angle, 0), coil(angle, 0.55), 1, rib);
    }
    const suture = mix(c.accent, INK, 0.2);
    for (let step = 0; step < 40; step += 1) {
      const from = (step / 16) * 2 * Math.PI;
      const to = ((step + 1) / 16) * 2 * Math.PI;
      p.line(coil(from, 1), coil(to, 1), 1.5, suture);
    }
    p.ellipse(CENTER, 3, 3, c.accent);
    p.ellipse([24, 41], 7, 8, mix(c.body, INK, 0.15));
    p.ellipse([23, 43], 5, 6, tentacle);
    for (const path of [
      [
        [20, 41],
        [12, 37],
        [7, 38],
      ],
      [
        [19, 46],
        [11, 47],
        [6, 51],
      ],
      [
        [22, 48],
        [17, 54],
        [17, 58],
      ],
    ] as const) {
      curve(p, path, 3.5, 1.5, tentacle);
    }
    p.eye([25, 37]);
  },
};
