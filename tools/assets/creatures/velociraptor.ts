import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const velociraptor: CreatureArt = {
  palette: { body: "#a27b4f", accent: "#5b3d2b", belly: "#e2d0a4" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    taper(p, [34, 40], [30, 48], 6, 3, far);
    taper(p, [30, 48], [34, 55], 3, 2, far);
    taper(p, [34, 55], [32, 59], 2, 2, far);
    p.rect(26, 58, 8, 2, far);
    p.polygon(
      [
        [46, 34],
        [62, 26],
        [62, 38],
        [48, 39],
      ],
      c.accent,
    );
    p.polygon(
      [
        [40, 33],
        [62, 30],
        [62, 32],
        [40, 41],
      ],
      c.body,
    );
    p.ellipse([34, 38], 11, 7, c.body);
    p.ellipse([31, 42], 7, 3, c.belly);
    p.ellipse([40, 42], 5, 6, c.body);
    taper(p, [38, 46], [35, 52], 5, 3, c.body);
    taper(p, [35, 52], [39, 57], 3, 2, c.body);
    p.rect(32, 58, 9, 2, c.body);
    p.polygon(
      [
        [38, 58],
        [37, 53],
        [34, 54],
        [36, 56],
      ],
      c.accent,
    );
    p.polygon(
      [
        [24, 33],
        [18, 27],
        [23, 25],
        [27, 31],
        [30, 37],
        [25, 39],
      ],
      c.body,
    );
    p.polygon(
      [
        [20, 24],
        [28, 28],
        [22, 31],
      ],
      c.accent,
    );
    p.polygon(
      [
        [2, 30],
        [8, 26],
        [15, 23],
        [21, 24],
        [23, 29],
        [17, 32],
        [6, 32],
      ],
      c.body,
    );
    p.line([4, 30], [17, 30], 1, mix(c.body, INK, 0.6));
    p.polygon(
      [
        [29, 36],
        [22, 41],
        [19, 50],
        [22, 48],
        [24, 51],
        [26, 47],
        [28, 49],
        [30, 42],
      ],
      c.accent,
    );
    p.line([28, 37], [22, 43], 2, c.body);
    p.line([22, 43], [19, 47], 1, c.body);
    p.eye([16, 26]);
  },
};
