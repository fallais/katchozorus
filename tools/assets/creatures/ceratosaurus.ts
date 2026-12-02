import { INK } from "../palette";
import { mix } from "../pixelImage";
import { spikeRow, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const ceratosaurus: CreatureArt = {
  palette: { body: "#56684c", accent: "#c4913f", belly: "#cdcb9c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    spikeRow(
      p,
      [
        [24, 28, 3],
        [29, 26, 3],
        [34, 25, 3],
        [39, 25, 3],
        [44, 26, 3],
        [49, 27, 3],
        [54, 26, 2.5],
      ],
      3,
      c.accent,
    );
    p.polygon(
      [
        [40, 27],
        [62, 24],
        [62, 28],
        [46, 40],
        [40, 40],
      ],
      c.body,
    );
    taper(p, [31, 40], [29, 57], 5, 3, far);
    p.rect(24, 57, 9, 3, far);
    p.line([22, 37], [19, 42], 2, far);
    p.ellipse([33, 34], 12, 8, c.body);
    p.ellipse([31, 38], 9, 3, c.belly);
    p.ellipse([39, 38], 6, 9, c.body);
    taper(p, [39, 44], [37, 57], 5, 4, c.body);
    p.rect(31, 57, 10, 3, c.body);
    taper(p, [26, 31], [18, 23], 8, 6, c.body);
    p.polygon(
      [
        [2, 25],
        [5, 21],
        [15, 19],
        [22, 20],
        [23, 25],
        [19, 30],
        [3, 30],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 28],
        [18, 28],
        [17, 30],
        [5, 30],
      ],
      c.belly,
    );
    p.polygon(
      [
        [5, 22],
        [7, 15],
        [10, 21],
      ],
      c.accent,
    );
    p.ellipse([15, 19], 2.5, 2, c.accent);
    p.line([25, 37], [21, 42], 2, c.body);
    p.eye([16, 23]);
  },
};
