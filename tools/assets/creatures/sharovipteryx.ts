import type { CreatureArt } from "./painter";
import { curve, taper } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const sharovipteryx: CreatureArt = {
  palette: { body: "#5a7a3a", accent: "#a8c050", belly: "#dcd8a0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const membrane = mix(c.accent, c.belly, 0.4);
    const rib = mix(c.accent, INK, 0.35);
    p.polygon(
      [
        [34, 40],
        [50, 26],
        [58, 44],
        [44, 44],
      ],
      mix(membrane, INK, 0.15),
    );
    p.line([34, 40], [50, 26], 2, far);
    p.line([50, 26], [53, 24], 1.5, far);
    p.polygon(
      [
        [34, 42],
        [52, 56],
        [60, 46],
        [44, 44],
      ],
      membrane,
    );
    p.line([44, 44], [50, 28], 1, rib);
    p.line([44, 44], [54, 54], 1, rib);
    curve(
      p,
      [
        [38, 43],
        [50, 45],
        [63, 46],
      ],
      3.5,
      1,
      c.body,
    );
    p.ellipse([29, 42], 9, 3.2, c.body);
    p.ellipse([28, 43.5], 6, 1.2, c.belly);
    taper(p, [35, 43], [52, 56], 3, 2, c.body);
    p.line([52, 56], [55, 58], 1.5, c.body);
    taper(p, [24, 44], [22, 49], 2, 1.5, far);
    taper(p, [27, 44], [26, 49], 2, 1.5, c.body);
    taper(p, [21, 41], [15, 39], 3.5, 3, c.body);
    p.ellipse([11, 38.5], 5, 3, c.body);
    p.line([7, 40], [13, 40.5], 1, mix(c.body, INK, 0.45));
    p.eye([11, 37]);
  },
};
