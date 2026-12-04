import { INK } from "../palette";
import { mix } from "../pixelImage";
import { curve, spikeRow, taper } from "./parts";
import type { CreatureArt } from "./painter";

/** A long, low lagoon crocodile with a blunt snout and a double row of armour scutes. */
export const machimosaurus: CreatureArt = {
  palette: { body: "#5e6b58", accent: "#3e4a3c", belly: "#cfc8a4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [44, 52], [49, 58], 4, 3, far);
    p.rect(46, 57, 7, 3, far);
    taper(p, [22, 52], [19, 58], 4, 3, far);
    p.rect(14, 57, 7, 3, far);
    curve(
      p,
      [
        [44, 48],
        [52, 49],
        [58, 52],
        [63, 57],
      ],
      9,
      2,
      c.body,
    );
    spikeRow(
      p,
      [
        [47, 45, 2],
        [51, 45.5, 2],
        [55, 47.5, 1.8],
        [59, 51, 1.5],
      ],
      3,
      c.accent,
    );
    p.ellipse([34, 48], 14, 6.5, c.body);
    p.ellipse([33, 52], 11, 2.5, c.belly);
    spikeRow(
      p,
      [
        [24, 42.5, 2],
        [28, 41.5, 2.2],
        [32, 41.2, 2.2],
        [36, 41.2, 2.2],
        [40, 41.8, 2.2],
        [44, 43, 2],
      ],
      3.2,
      c.accent,
    );
    taper(p, [40, 51], [43, 58], 5, 4, c.body);
    p.rect(40, 57, 8, 3, c.body);
    taper(p, [25, 51], [24, 58], 5, 4, c.body);
    p.rect(19, 57, 8, 3, c.body);
    p.polygon(
      [
        [1, 49],
        [3, 46.5],
        [12, 45.5],
        [18, 43],
        [23, 44],
        [23, 51],
        [12, 51],
        [2, 51],
      ],
      c.body,
    );
    p.line([3, 49.5], [16, 49.5], 1, INK);
    for (const x of [5, 8, 11, 14]) p.line([x, 49.5], [x, 50.5], 1, c.belly);
    p.ellipse([18.5, 43.5], 2.5, 1.8, c.accent);
    p.eye([18, 44.5]);
  },
};
