import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const dunkleosteus: CreatureArt = {
  palette: { body: "#4f6878", accent: "#aaa086", belly: "#c8d3d0" },
  draw: (p, c) => {
    const seam = mix(c.accent, INK, 0.4);
    p.polygon(
      [
        [32, 46],
        [44, 50],
        [38, 46],
      ],
      mix(c.body, INK, 0.3),
    );
    p.polygon(
      [
        [50, 39],
        [62, 22],
        [58, 38],
        [61, 50],
        [50, 42],
      ],
      c.body,
    );
    p.polygon(
      [
        [32, 31],
        [42, 22],
        [44, 32],
      ],
      c.body,
    );
    curve(
      p,
      [
        [16, 40],
        [36, 40],
        [54, 39],
      ],
      24,
      6,
      c.body,
    );
    p.ellipse([34, 46], 16, 3, c.belly);
    p.polygon(
      [
        [4, 36],
        [10, 29],
        [24, 27],
        [31, 30],
        [32, 40],
        [31, 50],
        [22, 53],
        [12, 52],
        [6, 47],
      ],
      c.accent,
    );
    p.line([24, 28], [21, 52], 1, seam);
    p.line([13, 30], [16, 40], 1, seam);
    p.line([16, 40], [24, 39], 1, seam);
    const blade = mix(c.accent, c.belly, 0.4);
    p.polygon(
      [
        [3, 41],
        [18, 44],
        [4, 51],
      ],
      INK,
    );
    p.polygon(
      [
        [3, 41],
        [5, 46],
        [7, 42],
      ],
      blade,
    );
    p.polygon(
      [
        [3, 50],
        [18, 45],
        [22, 50],
        [13, 55],
        [5, 54],
      ],
      blade,
    );
    p.polygon(
      [
        [3, 51],
        [4, 45],
        [7, 50],
      ],
      blade,
    );
    p.polygon(
      [
        [26, 47],
        [40, 57],
        [32, 48],
      ],
      c.body,
    );
    p.ellipse([13, 36], 3, 3, seam);
    p.eye([13, 36]);
  },
};
