import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

/** An otter-shaped swimmer: low sleek body, webbed feet and a flat scaly tail like a paddle. */
export const castorocauda: CreatureArt = {
  palette: { body: "#6a4a32", accent: "#3a3a3e", belly: "#cdb08a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    const web = mix(c.body, INK, 0.15);
    taper(p, [44, 48], [52, 50], 6, 5, c.accent);
    p.ellipse([56, 50], 7.5, 4.5, c.accent);
    const scale = mix(c.accent, c.belly, 0.45);
    p.patchColor = scale;
    for (const x of [51, 55, 59] as const) p.line([x, 46.5], [x - 1, 53.5], 1, scale);
    for (const y of [48.5, 51.5] as const) p.line([50, y], [62, y], 1, scale);
    p.patchColor = null;
    taper(p, [40, 50], [44, 58], 6, 5, far);
    p.polygon(
      [
        [40, 57],
        [48, 56],
        [50, 60],
        [38, 60],
      ],
      far,
    );
    taper(p, [18, 50], [16, 58], 5, 4, far);
    p.polygon(
      [
        [11, 57],
        [19, 57],
        [19, 60],
        [10, 60],
      ],
      far,
    );
    p.polygon(
      [
        [14, 44],
        [22, 38],
        [36, 37],
        [46, 41],
        [50, 48],
        [44, 54],
        [24, 55],
        [15, 52],
      ],
      c.body,
    );
    p.ellipse([30, 52], 13, 3, c.belly);
    taper(p, [44, 49], [48, 57], 7, 6, c.body);
    p.polygon(
      [
        [43, 56],
        [52, 55],
        [55, 60],
        [42, 60],
      ],
      web,
    );
    taper(p, [22, 50], [21, 57], 6, 5, c.body);
    p.polygon(
      [
        [15, 56],
        [24, 56],
        [24, 60],
        [13, 60],
      ],
      web,
    );
    p.polygon(
      [
        [2, 45],
        [7, 40],
        [15, 38],
        [21, 42],
        [20, 49],
        [12, 50],
        [4, 49],
      ],
      c.body,
    );
    p.ellipse([8, 48], 5, 1.8, c.belly);
    p.ellipse([2.5, 45.5], 1.6, 1.3, INK);
    p.ellipse([16, 39], 2.2, 1.6, mix(c.body, INK, 0.2));
    p.patchColor = mix(c.belly, INK, 0.1);
    for (const [from, to] of [
      [
        [4, 46],
        [-1, 44],
      ],
      [
        [4, 47],
        [-1, 48],
      ],
    ] as const) {
      p.line(from, to, 0.6, mix(c.belly, INK, 0.1));
    }
    p.patchColor = null;
    p.eye([10, 43]);
  },
};
