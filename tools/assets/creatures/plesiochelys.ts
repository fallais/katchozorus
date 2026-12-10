import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

const SHELL_CENTER: Point = [35, 47];
const SHELL_RADIUS: Point = [19, 11];

/** Where each scute on the near side of the shell sits, and its size. */
const SCUTES: readonly (readonly [x: number, y: number, rx: number, ry: number])[] = [
  [27, 45, 4, 2.4],
  [35, 44, 4.2, 2.4],
  [43, 45, 4, 2.4],
  [21, 48.5, 3, 1.8],
  [29, 48.5, 3.4, 1.8],
  [37, 48.5, 3.4, 1.8],
  [45, 48.5, 3.4, 1.8],
  [51, 49, 2.4, 1.6],
];

/** A coastal turtle on the sand: a low, rounded shell of scutes and clawed paddles, not flippers. */
export const plesiochelys: CreatureArt = {
  palette: { body: "#7c6a44", accent: "#4e4230", belly: "#e0cc8e" },
  draw: (p, c) => {
    const skin = mix(c.belly, c.body, 0.55);
    const farSkin = mix(skin, INK, 0.3);
    const claw = mix(c.belly, INK, 0.15);
    taper(p, [22, 50], [14, 55], 6, 4, farSkin);
    p.ellipse([13, 55.5], 4, 2, farSkin);
    taper(p, [50, 51], [58, 54], 6, 4, farSkin);

    const shell: Point[] = [];
    for (let angle = 0; angle <= Math.PI; angle += Math.PI / 20) {
      shell.push([
        SHELL_CENTER[0] + Math.cos(angle) * SHELL_RADIUS[0],
        SHELL_CENTER[1] + 4 - Math.sin(angle) * SHELL_RADIUS[1],
      ]);
    }
    p.polygon(shell, c.body);
    p.ellipse([SHELL_CENTER[0], SHELL_CENTER[1] + 5], SHELL_RADIUS[0], 2.5, c.belly);
    p.line([17, 51], [53, 51], 1, mix(c.belly, INK, 0.35));

    p.patchColor = c.accent;
    for (const [x, y, rx, ry] of SCUTES) p.ellipse([x, y], rx + 0.7, ry + 0.7, c.accent);
    p.patchColor = mix(c.body, c.belly, 0.25);
    for (const [x, y, rx, ry] of SCUTES) {
      p.ellipse([x, y], rx - 0.6, ry - 0.6, mix(c.body, c.belly, 0.25));
    }
    p.patchColor = null;

    taper(p, [47, 52], [56, 57], 7, 5, skin);
    p.ellipse([57, 57], 4, 2.2, skin);
    taper(p, [24, 51], [13, 57], 8, 6, skin);
    p.ellipse([11, 57.5], 5.5, 2.5, skin);
    for (const x of [7, 10, 13]) p.line([x, 58], [x - 1.5, 60], 1, claw);

    taper(p, [20, 48], [10, 44], 7, 6, skin);
    p.ellipse([7, 43], 6, 4.5, skin);
    p.polygon(
      [
        [1, 43],
        [3, 41],
        [5, 44],
        [2, 46],
      ],
      skin,
    );
    p.line([2, 45], [8, 45.5], 1, mix(skin, INK, 0.5));
    p.patchColor = mix(skin, c.accent, 0.45);
    p.ellipse([9, 40.5], 3, 1.2, mix(skin, c.accent, 0.45));
    p.patchColor = null;
    p.eye([6, 42]);
  },
};
