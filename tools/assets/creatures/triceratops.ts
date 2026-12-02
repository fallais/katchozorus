import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { pillarLeg, taper } from "./parts";
import type { CreatureArt } from "./painter";

const FRILL_CENTER: Point = [25, 31];
const FRILL_TILT = 0.55;

const frillPoint = (angle: number, rx: number, ry: number): Point => {
  const x = Math.cos(angle) * rx;
  const y = Math.sin(angle) * ry;
  return [
    FRILL_CENTER[0] + x * Math.cos(FRILL_TILT) - y * Math.sin(FRILL_TILT),
    FRILL_CENTER[1] + x * Math.sin(FRILL_TILT) + y * Math.cos(FRILL_TILT),
  ];
};

export const triceratops: CreatureArt = {
  palette: { body: "#7d7a52", accent: "#a8573a", belly: "#c4bd8c" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const horn = mix(c.belly, WHITE, 0.45);
    pillarLeg(p, 29, 46, 6, far);
    pillarLeg(p, 49, 46, 6, far);
    taper(p, [50, 40], [62, 47], 9, 2, c.body);
    p.ellipse([39, 41], 17, 11, c.body);
    p.ellipse([38, 47], 13, 4, c.belly);
    pillarLeg(p, 23, 47, 7, c.body);
    pillarLeg(p, 44, 46, 7, c.body);
    const rim: Point[] = [];
    const frill: Point[] = [];
    for (let step = 0; step < 24; step += 1) {
      const angle = (step / 24) * Math.PI * 2;
      rim.push(frillPoint(angle, 10, 14));
      frill.push(frillPoint(angle, 8.5, 12.5));
    }
    p.polygon(rim, mix(c.accent, INK, 0.35));
    p.polygon(frill, c.accent);
    p.ellipse([25, 31], 3, 4, mix(c.accent, c.belly, 0.4));
    p.polygon(
      [
        [3, 50],
        [6, 42],
        [13, 36],
        [22, 36],
        [28, 43],
        [24, 50],
        [12, 53],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 52],
        [4, 44],
        [9, 50],
      ],
      mix(c.body, INK, 0.45),
    );
    taper(p, [8, 42], [6, 36], 3, 1, horn);
    taper(p, [17, 37], [3, 27], 3.5, 1, horn);
    p.eye([17, 41]);
  },
};
