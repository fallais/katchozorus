import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const metoposaurus: CreatureArt = {
  palette: { body: "#5f6b4a", accent: "#3b4630", belly: "#bdb586" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [46, 51],
        [54, 53],
        [62, 55],
      ],
      8,
      2,
      c.body,
    );
    p.line([40, 53], [44, 58], 3.5, far);
    p.rect(42, 57, 6, 3, far);
    p.line([25, 53], [22, 58], 3.5, far);
    p.rect(18, 57, 6, 3, far);
    p.ellipse([36, 51], 13, 5.5, c.body);
    p.ellipse([36, 55], 10, 1.5, c.belly);
    for (const x of [30, 36, 42]) p.ellipse([x, 47], 1.5, 0.8, c.accent);
    p.line([44, 54], [47, 58], 4.5, c.body);
    p.rect(45, 57, 7, 3, c.body);
    p.line([28, 54], [26, 58], 4.5, c.body);
    p.rect(22, 57, 7, 3, c.body);
    p.polygon(
      [
        [1, 54],
        [3, 50],
        [14, 46],
        [26, 45],
        [30, 49],
        [29, 57],
        [3, 57],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 54],
        [28, 54],
        [28, 57],
        [3, 57],
      ],
      c.belly,
    );
    p.line([2, 54], [26, 53], 1, c.accent);
    for (const [x, y] of [
      [16, 49],
      [21, 48],
      [24, 51],
    ] as const) {
      p.ellipse([x, y], 1.2, 0.8, mix(c.body, INK, 0.3));
    }
    p.ellipse([9, 47], 2.5, 1.8, c.body);
    p.eye([9, 48]);
  },
};
