import { INK } from "../palette";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const pachycephalosaurus: CreatureArt = {
  palette: { body: "#9a7356", accent: "#d4c29c", belly: "#e3c9a2" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const knob = mix(c.accent, INK, 0.3);
    taper(p, [34, 42], [30, 50], 7, 4, far);
    taper(p, [30, 50], [32, 58], 4, 3, far);
    p.rect(26, 57, 8, 3, far);
    taper(p, [44, 35], [62, 30], 10, 2, c.body);
    p.ellipse([36, 38], 12, 9, c.body);
    p.ellipse([33, 42], 8, 4, c.belly);
    p.ellipse([41, 42], 6, 8, c.body);
    taper(p, [40, 48], [37, 53], 6, 4, c.body);
    taper(p, [37, 53], [39, 58], 4, 3, c.body);
    p.rect(33, 57, 9, 3, c.body);
    p.polygon(
      [
        [22, 38],
        [18, 28],
        [26, 26],
        [30, 36],
      ],
      c.body,
    );
    p.line([25, 40], [22, 45], 2, c.body);
    for (const [x, y] of [
      [24, 20],
      [25, 24],
      [24, 28],
      [21, 30],
    ] as const) {
      p.ellipse([x, y], 1.8, 1.8, knob);
    }
    p.polygon(
      [
        [5, 31],
        [8, 27],
        [16, 24],
        [23, 26],
        [23, 31],
        [16, 34],
        [8, 34],
      ],
      c.body,
    );
    p.ellipse([16, 21], 8, 7, c.accent);
    for (const [x, y] of [
      [9, 25],
      [12, 27],
    ] as const) {
      p.ellipse([x, y], 1.5, 1.5, knob);
    }
    p.eye([15, 28]);
  },
};
