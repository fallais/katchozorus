import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const plesiosaurus: CreatureArt = {
  palette: { body: "#6b7f5e", accent: "#46573c", belly: "#d3d6b8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.polygon(
      [
        [36, 46],
        [42, 46],
        [36, 51],
        [28, 55],
        [27, 53],
      ],
      far,
    );
    p.polygon(
      [
        [50, 46],
        [54, 45],
        [62, 52],
        [60, 54],
      ],
      far,
    );
    taper(p, [48, 42], [61, 45], 6, 2, c.body);
    p.ellipse([39, 43], 12, 7, c.body);
    p.ellipse([39, 47], 9, 2.5, c.belly);
    p.polygon(
      [
        [27, 39],
        [18, 31],
        [11, 28],
        [11, 33],
        [17, 36],
        [27, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 30],
        [6, 26],
        [12, 26],
        [14, 30],
        [11, 33],
        [4, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [29, 45],
        [37, 46],
        [31, 51],
        [20, 56],
        [18, 54],
      ],
      c.accent,
    );
    p.polygon(
      [
        [44, 47],
        [50, 46],
        [58, 55],
        [55, 56],
      ],
      c.accent,
    );
    p.eye([9, 28]);
  },
};
