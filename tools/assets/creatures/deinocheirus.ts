import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { taper } from "./parts";
import type { CreatureArt } from "./painter";

export const deinocheirus: CreatureArt = {
  palette: { body: "#5f6e4c", accent: "#b8743a", belly: "#cfc79e" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const claw = mix(c.belly, WHITE, 0.3);
    taper(p, [34, 42], [30, 50], 8, 5, far);
    taper(p, [30, 50], [32, 58], 5, 4, far);
    p.rect(26, 57, 9, 3, far);
    taper(p, [30, 36], [24, 46], 4, 3, far);
    taper(p, [24, 46], [22, 54], 3, 2, far);
    const hump: Point[] = [];
    for (let step = 0; step <= 12; step += 1) {
      const angle = (step / 12) * Math.PI;
      hump.push([37 - Math.cos(angle) * 12, 32 - Math.sin(angle) * (13 + 3 * Math.sin(angle / 2))]);
    }
    p.polygon(hump, c.accent);
    p.polygon(
      [
        [53, 35],
        [62, 30],
        [61, 41],
      ],
      c.accent,
    );
    taper(p, [46, 36], [60, 35], 9, 3, c.body);
    p.ellipse([36, 37], 14, 10, c.body);
    p.ellipse([33, 42], 9, 4, c.belly);
    p.ellipse([42, 42], 6, 8, c.body);
    taper(p, [41, 48], [39, 57], 6, 5, c.body);
    p.rect(34, 57, 10, 3, c.body);
    p.polygon(
      [
        [22, 35],
        [15, 22],
        [20, 18],
        [29, 31],
        [29, 38],
      ],
      c.body,
    );
    taper(p, [27, 36], [19, 47], 5, 3, c.body);
    taper(p, [19, 47], [16, 54], 3, 2, c.body);
    taper(p, [16, 53], [12, 58], 2, 0.5, claw);
    taper(p, [17, 54], [15, 59], 2, 0.5, claw);
    p.polygon(
      [
        [6, 22],
        [12, 17],
        [19, 15],
        [22, 19],
        [19, 23],
        [8, 26],
      ],
      c.body,
    );
    p.ellipse([5, 24], 4, 3, mix(c.belly, INK, 0.2));
    p.eye([17, 18]);
  },
};
