import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const preondactylus: CreatureArt = {
  palette: { body: "#6a5a7a", accent: "#d8c070", belly: "#e4dcd0" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const membrane = mix(c.belly, c.body, 0.35);
    p.polygon(
      [
        [33, 38],
        [47, 14],
        [51, 15],
        [50, 30],
        [41, 41],
      ],
      membrane,
    );
    p.line([33, 38], [49, 14], 2, far);
    p.line([36, 41], [56, 47], 1.5, c.body);
    p.polygon(
      [
        [53, 47],
        [57, 43],
        [62, 47],
        [57, 51],
      ],
      c.accent,
    );
    p.line([34, 43], [37, 50], 2, far);
    p.line([31, 43], [33, 50], 2, c.body);
    p.ellipse([31, 40], 6.5, 4, c.body);
    p.polygon(
      [
        [29, 38],
        [12, 15],
        [8, 17],
        [12, 31],
        [23, 42],
        [34, 43],
      ],
      c.belly,
    );
    p.line([29, 38], [10, 16], 2.5, c.body);
    p.line([26, 39], [21, 38], 4, c.body);
    p.polygon(
      [
        [7, 40],
        [14, 36],
        [21, 34],
        [24, 38],
        [19, 42],
        [8, 42],
      ],
      c.body,
    );
    p.line([8, 41], [18, 40], 1, mix(c.body, INK, 0.45));
    for (const x of [9, 12]) {
      p.polygon(
        [
          [x, 41],
          [x + 1, 43],
          [x + 2, 41],
        ],
        c.belly,
      );
    }
    p.polygon(
      [
        [17, 34],
        [22, 30],
        [22, 35],
      ],
      c.accent,
    );
    p.eye([19, 37]);
  },
};
