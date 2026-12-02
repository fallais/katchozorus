import { INK } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";
import { curve, pillarLeg } from "./parts";

export const deinotherium: CreatureArt = {
  palette: { body: "#7b736a", accent: "#e6d9bb", belly: "#a39a8e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    pillarLeg(p, 22, 40, 7, far);
    pillarLeg(p, 44, 40, 7, far);
    p.line([54, 30], [58, 44], 2, c.body);
    p.ellipse([38, 33], 18, 13, c.body);
    p.ellipse([36, 41], 13, 4, c.belly);
    pillarLeg(p, 26, 40, 8, c.body);
    pillarLeg(p, 48, 40, 8, c.body);
    p.ellipse([16, 28], 9, 9, c.body);
    p.polygon(
      [
        [18, 20],
        [26, 22],
        [27, 34],
        [20, 36],
      ],
      mix(c.body, INK, 0.1),
    );
    curve(
      p,
      [
        [9, 30],
        [6, 38],
        [5, 46],
        [7, 51],
      ],
      6,
      3,
      c.body,
    );
    curve(
      p,
      [
        [12, 36],
        [12, 42],
        [15, 47],
        [19, 49],
      ],
      3.5,
      2,
      c.accent,
    );
    p.eye([12, 25]);
  },
};
