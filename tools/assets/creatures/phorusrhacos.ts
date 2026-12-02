import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { taper } from "./parts";

export const phorusrhacos: CreatureArt = {
  palette: { body: "#6f5843", accent: "#d6a23e", belly: "#dccbab" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    const legs = mix(c.accent, INK, 0.35);
    p.line([38, 36], [40, 48], 3, far);
    p.line([40, 48], [36, 58], 2, legs);
    p.polygon(
      [
        [31, 58],
        [38, 57],
        [38, 60],
        [31, 60],
      ],
      legs,
    );
    p.polygon(
      [
        [44, 26],
        [60, 22],
        [62, 28],
        [58, 34],
        [46, 36],
      ],
      c.body,
    );
    p.ellipse([36, 30], 12, 9, c.body);
    p.ellipse([34, 35], 8, 3, c.belly);
    p.polygon(
      [
        [34, 25],
        [48, 26],
        [44, 33],
        [36, 32],
      ],
      mix(c.body, INK, 0.15),
    );
    p.line([32, 36], [30, 46], 4, c.body);
    p.line([30, 46], [28, 57], 2, legs);
    p.polygon(
      [
        [22, 57],
        [31, 57],
        [32, 60],
        [22, 60],
      ],
      legs,
    );
    taper(p, [30, 26], [19, 12], 9, 7, c.body);
    p.ellipse([18, 10], 7, 6, c.body);
    p.polygon(
      [
        [15, 4],
        [5, 5],
        [2, 8],
        [2, 15],
        [4, 18],
        [5, 13],
        [9, 15],
        [16, 15],
      ],
      c.accent,
    );
    p.line([5, 11], [15, 11.5], 0.8, mix(c.accent, INK, 0.5));
    p.eye([17, 8]);
  },
};
