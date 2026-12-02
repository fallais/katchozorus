import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const deinonychus: CreatureArt = {
  palette: { body: "#7a6450", accent: "#3a3438", belly: "#d8c6a2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const claw = mix(c.belly, INK, 0.15);
    p.ellipse([40, 38], 4, 6, far);
    taper(p, [40, 42], [44, 50], 4, 3, far);
    taper(p, [44, 50], [43, 58], 3, 2, far);
    p.rect(39, 57, 7, 3, far);
    p.polygon(
      [
        [50, 26],
        [62, 22],
        [62, 34],
        [50, 34],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 30],
        [50, 28],
        [62, 26],
        [62, 30],
        [50, 33],
        [40, 38],
      ],
      c.body,
    );
    p.ellipse([30, 34], 12, 6, c.body);
    p.ellipse([28, 37], 8, 2, c.belly);
    p.ellipse([35, 38], 5, 7, c.body);
    taper(p, [35, 42], [30, 50], 4, 3, c.body);
    taper(p, [30, 50], [32, 58], 3, 2, c.body);
    p.rect(29, 57, 8, 3, c.body);
    p.polygon(
      [
        [30, 56],
        [27, 54],
        [26, 50],
        [28, 49],
        [29, 52],
        [32, 55],
      ],
      claw,
    );
    p.polygon(
      [
        [27, 32],
        [21, 37],
        [14, 41],
        [16, 46],
        [22, 45],
        [28, 40],
      ],
      c.accent,
    );
    taper(p, [26, 34], [16, 40], 3, 2, c.body);
    p.polygon(
      [
        [16, 39],
        [12, 41],
        [15, 42],
      ],
      claw,
    );
    p.polygon(
      [
        [17, 31],
        [20, 22],
        [26, 26],
        [26, 34],
      ],
      c.body,
    );
    p.polygon(
      [
        [3, 24],
        [10, 19],
        [19, 18],
        [23, 22],
        [21, 27],
        [4, 27],
      ],
      c.body,
    );
    p.eye([16, 21]);
  },
};
