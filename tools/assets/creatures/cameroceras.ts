import type { CreatureArt } from "./painter";
import { curve } from "./parts";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const cameroceras: CreatureArt = {
  palette: { body: "#cfae7c", accent: "#8a4e34", belly: "#efe0bc" },
  draw: (p, c) => {
    const tentacle = mix(c.accent, c.belly, 0.35);
    const farTentacle = mix(tentacle, INK, 0.3);
    for (const path of [
      [
        [16, 34],
        [8, 30],
        [3, 32],
      ],
      [
        [16, 37],
        [7, 38],
        [3, 42],
      ],
    ] as const) {
      curve(p, path, 3, 1.5, farTentacle);
    }
    p.polygon(
      [
        [14, 29],
        [62, 37],
        [14, 51],
      ],
      c.body,
    );
    for (let x = 22; x <= 56; x += 6) {
      const top = 29 + ((x - 14) * 8) / 48;
      const bottom = 51 - ((x - 14) * 14) / 48;
      p.line([x, top + 1.5], [x - 1, bottom - 1.5], 2, c.accent);
    }
    p.polygon(
      [
        [16, 45],
        [58, 39],
        [16, 49],
      ],
      c.belly,
    );
    p.ellipse([15, 40], 4, 11, mix(c.body, INK, 0.15));
    p.ellipse([13, 40], 6, 8, tentacle);
    for (const path of [
      [
        [12, 42],
        [6, 46],
        [3, 52],
      ],
      [
        [11, 45],
        [9, 50],
        [10, 55],
      ],
      [
        [10, 38],
        [4, 37],
        [2, 40],
      ],
    ] as const) {
      curve(p, path, 3.5, 1.5, tentacle);
    }
    p.eye([13, 36]);
  },
};
