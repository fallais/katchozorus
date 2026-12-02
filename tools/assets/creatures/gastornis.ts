import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const gastornis: CreatureArt = {
  palette: { body: "#5e4b3c", accent: "#d9b04c", belly: "#8f7864" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const leg = mix(c.accent, INK, 0.45);
    taper(p, [36, 40], [34, 57], 6, 4, mix(leg, INK, 0.2));
    p.rect(28, 57, 9, 3, mix(leg, INK, 0.2));
    p.polygon(
      [
        [46, 26],
        [58, 22],
        [56, 34],
        [48, 36],
      ],
      far,
    );
    p.ellipse([38, 32], 14, 12, c.body);
    p.ellipse([36, 38], 9, 5, c.belly);
    p.polygon(
      [
        [36, 28],
        [46, 30],
        [42, 36],
      ],
      far,
    );
    taper(p, [42, 40], [42, 57], 7, 5, leg);
    p.rect(36, 57, 11, 3, leg);
    taper(p, [30, 28], [18, 18], 10, 8, c.body);
    p.ellipse([16, 16], 7, 6, c.body);
    p.polygon(
      [
        [12, 10],
        [4, 14],
        [2, 20],
        [6, 25],
        [14, 24],
        [12, 18],
      ],
      c.accent,
    );
    p.line([3, 19], [12, 19], 1, mix(c.accent, INK, 0.5));
    p.eye([16, 14]);
  },
};
