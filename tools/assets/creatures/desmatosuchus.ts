import { curve, pillarLeg, spikeRow } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const desmatosuchus: CreatureArt = {
  palette: { body: "#6f6a54", accent: "#e6d6a4", belly: "#b8ac84" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const band = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [26, 40],
        [36, 26],
        [42, 20],
        [38, 28],
        [30, 42],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [50, 46],
        [57, 50],
        [62, 56],
      ],
      11,
      2,
      c.body,
    );
    pillarLeg(p, 20, 48, 4, far);
    pillarLeg(p, 46, 48, 4, far);
    p.ellipse([35, 46], 18, 8, c.body);
    p.ellipse([34, 51], 14, 2.5, c.belly);
    for (let x = 24; x <= 48; x += 6) p.line([x, 39], [x - 1, 50], 1.5, band);
    spikeRow(
      p,
      [
        [32, 39, 3],
        [38, 39, 3],
        [44, 40, 3],
        [50, 43, 2.5],
      ],
      3,
      c.accent,
    );
    pillarLeg(p, 41, 50, 5, c.body);
    pillarLeg(p, 25, 50, 5, c.body);
    p.polygon(
      [
        [20, 42],
        [14, 30],
        [8, 24],
        [11, 32],
        [17, 45],
      ],
      c.accent,
    );
    p.polygon(
      [
        [24, 44],
        [26, 32],
        [30, 24],
        [30, 33],
        [28, 45],
      ],
      c.accent,
    );
    p.ellipse([15, 47], 6, 5, c.body);
    p.polygon(
      [
        [2, 49],
        [5, 45],
        [12, 43],
        [14, 52],
        [3, 52],
      ],
      c.body,
    );
    p.line([3, 50], [12, 50], 1, band);
    p.eye([12, 45]);
  },
};
