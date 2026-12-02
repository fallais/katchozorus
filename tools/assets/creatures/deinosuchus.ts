import { INK } from "../palette";
import { mix } from "../pixelImage";
import { spikeRow } from "./parts";
import type { CreatureArt } from "./painter";

export const deinosuchus: CreatureArt = {
  palette: { body: "#4f5b3b", accent: "#333c27", belly: "#bdb88d" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.line([22, 52], [18, 58], 3, far);
    p.rect(14, 57, 6, 3, far);
    p.line([42, 52], [46, 58], 3, far);
    p.rect(43, 57, 6, 3, far);
    p.polygon(
      [
        [40, 45],
        [62, 50],
        [62, 53],
        [40, 55],
      ],
      c.body,
    );
    spikeRow(
      p,
      [
        [44, 46, 2],
        [49, 47, 2],
        [54, 48, 2],
        [58, 49, 2],
      ],
      3,
      c.accent,
    );
    p.ellipse([30, 50], 15, 6, c.body);
    p.ellipse([30, 54], 12, 2, c.belly);
    spikeRow(
      p,
      [
        [20, 45, 2],
        [25, 44, 2],
        [30, 44, 2],
        [35, 44, 2],
        [40, 45, 2],
      ],
      4,
      c.accent,
    );
    p.line([20, 53], [16, 58], 4, c.body);
    p.rect(11, 57, 7, 3, c.body);
    p.line([38, 53], [40, 58], 4, c.body);
    p.rect(37, 57, 7, 3, c.body);
    p.polygon(
      [
        [2, 50],
        [6, 47],
        [16, 45],
        [18, 54],
        [4, 54],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 52],
        [16, 52],
        [16, 54],
        [4, 54],
      ],
      c.belly,
    );
    p.line([3, 52], [16, 52], 1, mix(c.body, INK, 0.5));
    p.ellipse([13, 46], 2.5, 2, c.body);
    p.eye([13, 46]);
  },
};
