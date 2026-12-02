import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const microraptor: CreatureArt = {
  palette: { body: "#30333f", accent: "#35606c", belly: "#596178" },
  draw: (p, c) => {
    const farBody = mix(c.body, INK, 0.25);
    const farAccent = mix(c.accent, INK, 0.3);
    p.polygon(
      [
        [30, 34],
        [40, 18],
        [52, 8],
        [55, 14],
        [52, 22],
        [46, 30],
        [40, 40],
      ],
      farAccent,
    );
    p.polygon(
      [
        [30, 34],
        [40, 18],
        [50, 10],
        [42, 22],
        [34, 36],
      ],
      farBody,
    );
    p.polygon(
      [
        [40, 40],
        [52, 44],
        [60, 50],
        [52, 52],
        [42, 46],
      ],
      farAccent,
    );
    p.polygon(
      [
        [48, 36],
        [62, 32],
        [62, 44],
        [48, 40],
      ],
      c.accent,
    );
    taper(p, [38, 36], [56, 38], 4, 2, c.body);
    p.ellipse([31, 37], 10, 5, c.body);
    p.ellipse([30, 39], 7, 2, c.belly);
    p.polygon(
      [
        [36, 40],
        [46, 48],
        [54, 56],
        [44, 56],
        [36, 46],
      ],
      c.accent,
    );
    taper(p, [36, 40], [46, 50], 4, 2, c.body);
    p.polygon(
      [
        [26, 34],
        [20, 18],
        [10, 6],
        [17, 8],
        [24, 14],
        [30, 22],
        [33, 30],
        [34, 40],
      ],
      c.accent,
    );
    p.polygon(
      [
        [26, 34],
        [20, 18],
        [11, 7],
        [22, 22],
        [28, 36],
      ],
      c.body,
    );
    p.ellipse([18, 33], 5, 4, c.body);
    p.polygon(
      [
        [16, 31],
        [6, 34],
        [7, 36],
        [16, 37],
      ],
      c.body,
    );
    p.eye([18, 32]);
  },
};
