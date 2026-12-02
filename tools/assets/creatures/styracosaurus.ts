import { INK, WHITE } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import { pillarLeg, taper } from "./parts";
import type { CreatureArt } from "./painter";

const FRILL_CENTER: Point = [25, 32];
const FRILL_TILT = 0.55;

const frillPoint = (angle: number, rx: number, ry: number): Point => {
  const x = Math.cos(angle) * rx;
  const y = Math.sin(angle) * ry;
  return [
    FRILL_CENTER[0] + x * Math.cos(FRILL_TILT) - y * Math.sin(FRILL_TILT),
    FRILL_CENTER[1] + x * Math.sin(FRILL_TILT) + y * Math.cos(FRILL_TILT),
  ];
};

export const styracosaurus: CreatureArt = {
  palette: { body: "#8e6b4a", accent: "#d3a03c", belly: "#d9c39e" },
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
    for (const angle of [-2.3, -1.8, -1.3, -0.8, -0.3]) {
      const left = frillPoint(angle - 0.18, 8, 11);
      const right = frillPoint(angle + 0.18, 8, 11);
      const tip = frillPoint(angle, 16, 19);
      p.polygon([left, tip, right], horn);
    }
    const rim: Point[] = [];
    const frill: Point[] = [];
    for (let step = 0; step < 24; step += 1) {
      const angle = (step / 24) * Math.PI * 2;
      rim.push(frillPoint(angle, 9, 12));
      frill.push(frillPoint(angle, 7.5, 10.5));
    }
    p.polygon(rim, mix(c.accent, INK, 0.35));
    p.polygon(frill, c.accent);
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
    taper(p, [9, 43], [5, 25], 4, 1, horn);
    p.eye([17, 41]);
  },
};
