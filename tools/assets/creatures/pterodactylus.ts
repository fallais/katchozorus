import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

export const pterodactylus: CreatureArt = {
  palette: { body: "#b89a7a", accent: "#7a4a3a", belly: "#ece0c8" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    p.polygon(
      [
        [38, 32],
        [45, 20],
        [56, 5],
        [58, 14],
        [56, 23],
        [51, 32],
        [44, 40],
      ],
      mix(c.accent, INK, 0.25),
    );
    p.line([38, 32], [45, 20], 2, far);
    p.line([45, 20], [56, 5], 1.5, far);
    p.line([44, 40], [52, 45], 1.5, far);
    p.line([52, 45], [55, 44], 1, far);
    p.ellipse([38, 36], 7.5, 5, c.body);
    p.ellipse([37, 38.5], 5.5, 1.6, c.belly);
    p.line([45, 36], [49, 37], 1.2, c.body);
    p.line([42, 39], [49, 47], 1.8, c.body);
    p.line([49, 47], [53, 46], 1.2, c.body);
    p.polygon(
      [
        [33, 34],
        [23, 42],
        [3, 49],
        [11, 52],
        [20, 52],
        [29, 49],
        [37, 45],
        [43, 41],
      ],
      c.accent,
    );
    p.line([33, 34], [23, 42], 2.2, c.body);
    p.line([23, 42], [4, 49], 1.5, c.body);
    p.line([23, 42], [20, 39], 1, c.body);
    p.polygon(
      [
        [32, 31],
        [27, 27],
        [22, 20],
        [20, 24],
        [25, 30],
        [32, 36],
      ],
      c.body,
    );
    p.polygon(
      [
        [15, 19.5],
        [18, 17],
        [23, 16],
        [26, 17.5],
        [24, 20],
        [19, 20.5],
      ],
      c.accent,
    );
    p.ellipse([20, 22], 4, 3, c.body);
    p.polygon(
      [
        [17, 20],
        [2, 24],
        [2, 25.5],
        [17, 25],
      ],
      c.body,
    );
    for (const x of [5, 8, 11, 14]) {
      p.polygon(
        [
          [x, 24],
          [x + 0.5, 26],
          [x + 1.5, 24],
        ],
        WHITE,
      );
    }
    p.line([3, 24.3], [17, 23.3], 1, INK);
    p.eye([19, 21]);
  },
};
