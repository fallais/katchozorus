import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

const WHORL_X = 15;
const WHORL_Y = 45;
const WHORL_RADIUS = 6;
const WHORL_TEETH = 9;

export const helicoprion: CreatureArt = {
  palette: { body: "#4f6475", accent: "#ece2c8", belly: "#b8c8d0" },
  draw: (p, c) => {
    p.polygon(
      [
        [48, 38],
        [62, 22],
        [60, 38],
        [62, 50],
      ],
      c.body,
    );
    p.polygon(
      [
        [28, 32],
        [36, 22],
        [40, 32],
      ],
      c.body,
    );
    p.polygon(
      [
        [4, 38],
        [12, 31],
        [30, 30],
        [46, 34],
        [52, 38],
        [46, 42],
        [30, 46],
        [12, 44],
      ],
      c.body,
    );
    p.ellipse([28, 42], 17, 3, c.belly);
    p.polygon(
      [
        [42, 42],
        [44, 49],
        [47, 41],
      ],
      c.body,
    );
    const gum = mix(c.body, INK, 0.4);
    p.ellipse([WHORL_X, WHORL_Y], WHORL_RADIUS, WHORL_RADIUS, gum);
    for (let i = 0; i < WHORL_TEETH; i += 1) {
      const angle = (i / WHORL_TEETH) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const side = 1.6;
      p.polygon(
        [
          [
            WHORL_X + cos * (WHORL_RADIUS - 1) - sin * side,
            WHORL_Y + sin * (WHORL_RADIUS - 1) + cos * side,
          ],
          [WHORL_X + cos * (WHORL_RADIUS + 2), WHORL_Y + sin * (WHORL_RADIUS + 2)],
          [
            WHORL_X + cos * (WHORL_RADIUS - 1) + sin * side,
            WHORL_Y + sin * (WHORL_RADIUS - 1) - cos * side,
          ],
        ],
        c.accent,
      );
    }
    p.ellipse([WHORL_X, WHORL_Y], 2.5, 2.5, c.accent);
    p.polygon(
      [
        [3, 39],
        [12, 36],
        [24, 37],
        [24, 40],
        [10, 40],
      ],
      c.body,
    );
    p.polygon(
      [
        [22, 40],
        [26, 50],
        [30, 41],
      ],
      c.body,
    );
    p.eye([12, 34]);
  },
};
