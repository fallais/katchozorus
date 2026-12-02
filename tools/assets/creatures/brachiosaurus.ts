import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, pillarLeg } from "./parts";
import type { CreatureArt } from "./painter";

export const brachiosaurus: CreatureArt = {
  palette: { body: "#7c876a", accent: "#56603f", belly: "#bcc29f" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [46, 36],
        [54, 40],
        [62, 46],
      ],
      9,
      2,
      c.body,
    );
    pillarLeg(p, 25, 36, 6, far);
    pillarLeg(p, 45, 40, 6, far);
    p.polygon(
      [
        [14, 30],
        [24, 25],
        [40, 30],
        [50, 36],
        [48, 45],
        [30, 46],
        [16, 42],
      ],
      c.body,
    );
    p.ellipse([30, 42], 13, 3, c.belly);
    pillarLeg(p, 16, 36, 7, c.body);
    pillarLeg(p, 38, 41, 7, c.body);
    p.polygon(
      [
        [12, 34],
        [11, 10],
        [17, 8],
        [19, 15],
        [27, 28],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 8],
        [8, 5],
        [17, 5],
        [19, 9],
        [15, 12],
        [5, 11],
      ],
      c.body,
    );
    p.ellipse([13, 4], 4, 2.5, c.accent);
    p.eye([14, 7]);
  },
};
