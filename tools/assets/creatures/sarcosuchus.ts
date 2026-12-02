import { INK } from "../palette";
import { mix } from "../pixelImage";
import { spikeRow, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const sarcosuchus: CreatureArt = {
  palette: { body: "#5d5a3c", accent: "#3d3b28", belly: "#c8bd8c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [28, 50], [26, 58], 4, 3, far);
    p.rect(22, 57, 6, 3, far);
    taper(p, [46, 50], [49, 58], 4, 3, far);
    p.rect(46, 57, 7, 3, far);
    spikeRow(
      p,
      [
        [46, 46, 3],
        [51, 47, 3],
        [56, 49, 2],
      ],
      3,
      c.accent,
    );
    p.polygon(
      [
        [42, 44],
        [52, 46],
        [62, 52],
        [62, 54],
        [50, 54],
        [42, 54],
      ],
      c.body,
    );
    spikeRow(
      p,
      [
        [22, 43, 2],
        [27, 42, 3],
        [32, 42, 3],
        [37, 42, 3],
        [42, 43, 3],
      ],
      4,
      c.accent,
    );
    p.ellipse([32, 48], 15, 6, c.body);
    p.ellipse([31, 52], 11, 2, c.belly);
    p.ellipse([43, 51], 5, 4, c.body);
    taper(p, [43, 53], [40, 58], 4, 3, c.body);
    p.rect(36, 57, 7, 3, c.body);
    taper(p, [22, 51], [18, 58], 4, 3, c.body);
    p.rect(14, 57, 7, 3, c.body);
    p.polygon(
      [
        [6, 47],
        [15, 47],
        [19, 44],
        [24, 43],
        [25, 50],
        [16, 51],
        [6, 50],
      ],
      c.body,
    );
    p.polygon(
      [
        [6, 50],
        [16, 50],
        [24, 50],
        [18, 53],
        [6, 52],
      ],
      mix(c.body, INK, 0.1),
    );
    p.ellipse([6, 48], 4, 3.5, c.body);
    p.ellipse([20, 44], 3, 2.5, c.body);
    p.eye([20, 44]);
  },
};
