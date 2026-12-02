import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const cladoselache: CreatureArt = {
  palette: { body: "#5f7f98", accent: "#3e566a", belly: "#dfe4e0" },
  draw: (p, c) => {
    p.polygon(
      [
        [18, 44],
        [30, 52],
        [24, 44],
      ],
      mix(c.accent, INK, 0.3),
    );
    p.polygon(
      [
        [50, 40],
        [61, 24],
        [62, 28],
        [56, 40],
        [62, 52],
        [60, 55],
      ],
      c.accent,
    );
    for (const [x, height] of [
      [24, 14],
      [40, 10],
    ] as const) {
      p.polygon(
        [
          [x, 36],
          [x + 3, 36 - height],
          [x + 9, 37],
        ],
        c.accent,
      );
      p.line([x, 37], [x + 2, 35 - height], 1.5, c.belly);
    }
    curve(
      p,
      [
        [30, 40],
        [52, 40],
      ],
      11,
      4,
      c.body,
    );
    p.ellipse([26, 40], 21, 7, c.body);
    p.ellipse([26, 44.5], 18, 2.5, c.belly);
    p.line([6, 42.5], [11, 43], 1, INK);
    for (let x = 15; x <= 21; x += 2) {
      p.line([x, 38], [x - 1, 44], 1, mix(c.body, INK, 0.3));
    }
    p.polygon(
      [
        [16, 44],
        [30, 54],
        [24, 45],
      ],
      c.accent,
    );
    p.eye([11, 38]);
  },
};
