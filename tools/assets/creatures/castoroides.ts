import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A beaver the size of a bear, with incisors as long as a forearm and a narrow tail. */
export const castoroides: CreatureArt = {
  palette: { body: "#6e4a2d", accent: "#3d3a3a", belly: "#b98d5f" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [50, 50],
        [58, 52],
        [64, 56],
        [64, 59],
        [54, 59],
        [48, 56],
      ],
      c.accent,
    );
    p.rect(23, 48, 6, 10, far);
    p.rect(19, 57, 10, 3, far);
    p.polygon(
      [
        [14, 36],
        [20, 27],
        [30, 21],
        [42, 22],
        [52, 31],
        [56, 43],
        [54, 54],
        [44, 58],
        [26, 55],
        [16, 48],
      ],
      c.body,
    );
    p.ellipse([30, 53], 12, 4, c.belly);
    p.patchColor = far;
    for (const [x, y] of [
      [32, 27],
      [40, 28],
      [47, 35],
      [37, 36],
      [45, 44],
      [30, 38],
    ] as const) {
      p.line([x, y], [x + 3, y + 4], 1.1, far);
    }
    p.patchColor = c.belly;
    p.ellipse([46, 49], 9, 8.5, c.body);
    p.polygon(
      [
        [36, 56],
        [50, 54],
        [53, 60],
        [31, 60],
      ],
      c.accent,
    );
    taper(p, [21, 46], [17, 56], 7, 5, c.body);
    p.polygon(
      [
        [9, 57],
        [19, 55],
        [21, 60],
        [9, 60],
      ],
      c.accent,
    );
    p.polygon(
      [
        [2, 34],
        [6, 27],
        [13, 22],
        [21, 23],
        [26, 30],
        [24, 40],
        [15, 44],
        [5, 42],
      ],
      c.body,
    );
    p.ellipse([20, 24], 2.8, 2.6, c.accent);
    p.ellipse([8, 38], 5.5, 4, c.belly);
    p.polygon(
      [
        [3, 40],
        [8, 40],
        [7.5, 50],
        [4.5, 49],
      ],
      mix(WHITE, c.accent, 0.12),
    );
    p.line([5.8, 41], [6, 49], 0.7, mix(c.body, INK, 0.5));
    p.ellipse([2.8, 33.5], 1.9, 1.5, INK);
    p.eye([13, 30]);
  },
};
