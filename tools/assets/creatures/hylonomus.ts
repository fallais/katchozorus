import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A small, slender lizard-shape with splayed legs, a long tail and quick feet. */
export const hylonomus: CreatureArt = {
  palette: { body: "#8c6b3c", accent: "#4a3a24", belly: "#dcc894" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    curve(
      p,
      [
        [42, 50],
        [54, 54],
        [61, 48],
        [56, 40],
      ],
      7,
      1.2,
      c.body,
    );
    taper(p, [24, 50], [19, 56], 4, 2.5, far);
    p.line([19, 56], [15, 59], 2, far);
    taper(p, [40, 51], [45, 56], 4.5, 2.5, far);
    p.line([45, 56], [41, 59], 2, far);
    p.polygon(
      [
        [18, 44],
        [25, 42],
        [36, 43],
        [44, 47],
        [44, 53],
        [35, 55],
        [23, 54],
        [17, 50],
      ],
      c.body,
    );
    p.ellipse([31, 53.5], 11, 1.8, c.belly);
    p.patchColor = c.accent;
    for (const x of [23, 28, 33, 38] as const) p.line([x, 43], [x + 2, 49], 1.6, c.accent);
    p.patchColor = c.belly;
    taper(p, [27, 50], [30, 56], 5, 3, c.body);
    p.line([30, 56], [25, 59.5], 2.2, c.body);
    taper(p, [38, 51], [36, 56], 6, 3, c.body);
    p.line([36, 56], [32, 59.5], 2.2, c.body);
    for (const [x, y] of [
      [23, 60],
      [22, 58.5],
      [30, 60],
      [29, 58.5],
    ] as const)
      p.line([x + 3, 59], [x, y], 0.8, c.body);
    taper(p, [21, 46], [14, 42], 9, 7, c.body);
    p.polygon(
      [
        [2, 42],
        [6, 38],
        [13, 36],
        [18, 39],
        [17, 45],
        [8, 46],
        [3, 45],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 44],
        [15, 43.5],
        [13, 46.5],
        [6, 46.5],
      ],
      c.belly,
    );
    p.line([2.5, 43.3], [13, 43], 0.8, mix(c.body, INK, 0.6));
    p.eye([10.5, 39.8]);
  },
};
