import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const quetzalcoatlus: CreatureArt = {
  palette: { body: "#a3a59c", accent: "#c4532f", belly: "#e6e2d4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const membrane = mix(mix(c.body, c.accent, 0.35), INK, 0.35);
    taper(p, [44, 44], [47, 52], 3, 2, far);
    taper(p, [47, 52], [46, 59], 2, 2, far);
    p.rect(44, 58, 5, 2, far);
    taper(p, [31, 31], [30, 44], 3, 2, far);
    taper(p, [30, 44], [32, 59], 2, 2, far);
    p.rect(30, 58, 5, 2, far);
    p.polygon(
      [
        [29, 29],
        [42, 30],
        [52, 33],
        [47, 40],
        [36, 44],
        [27, 44],
      ],
      membrane,
    );
    p.polygon(
      [
        [28, 31],
        [34, 30],
        [42, 35],
        [46, 40],
        [45, 45],
        [39, 46],
        [32, 43],
        [28, 37],
      ],
      c.body,
    );
    p.ellipse([37, 41], 5, 2, c.belly);
    taper(p, [43, 43], [45, 51], 4, 2, c.body);
    taper(p, [45, 51], [43, 59], 2, 2, c.body);
    p.rect(41, 58, 6, 2, c.body);
    taper(p, [31, 31], [25, 43], 5, 3, c.body);
    taper(p, [25, 43], [24, 59], 3, 2, c.body);
    p.rect(21, 58, 5, 2, c.body);
    taper(p, [25, 43], [52, 33], 2.5, 1, membrane);
    taper(p, [32, 32], [21, 11], 5, 3, c.body);
    p.polygon(
      [
        [19, 8],
        [27, 3],
        [25, 10],
      ],
      c.accent,
    );
    p.ellipse([21, 10], 4, 3, c.body);
    p.polygon(
      [
        [17, 8],
        [23, 11],
        [4, 30],
      ],
      mix(c.belly, c.accent, 0.3),
    );
    p.eye([21, 9]);
  },
};
