import type { CreatureArt, CreaturePainter } from "./painter";
import { curve, taper } from "./parts";
import { INK, WHITE } from "../palette";
import { mix, type Rgba } from "../pixelImage";
import type { Point } from "../painter";

const lobeFin = (p: CreaturePainter, base: Point, tip: Point, flesh: Rgba, rays: Rgba): void => {
  taper(p, base, tip, 6, 4, flesh);
  const dx = tip[0] - base[0];
  const dy = tip[1] - base[1];
  p.polygon(
    [
      [tip[0] - dy * 0.35, tip[1] + dx * 0.35],
      [tip[0] + dx * 0.5, tip[1] + dy * 0.5],
      [tip[0] + dy * 0.35, tip[1] - dx * 0.35],
    ],
    rays,
  );
};

export const hyneria: CreatureArt = {
  palette: { body: "#5e6b3c", accent: "#a5803e", belly: "#bdb48a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    lobeFin(p, [20, 44], [27, 49], far, mix(c.accent, INK, 0.3));
    p.polygon(
      [
        [44, 40],
        [60, 28],
        [62, 40],
        [60, 52],
      ],
      c.accent,
    );
    p.polygon(
      [
        [38, 34],
        [44, 26],
        [48, 35],
      ],
      c.accent,
    );
    curve(
      p,
      [
        [14, 40],
        [32, 40],
        [56, 40],
      ],
      20,
      5,
      c.body,
    );
    p.ellipse([30, 45], 15, 3, c.belly);
    for (let x = 24; x <= 46; x += 5) {
      for (let y = 36; y <= 42; y += 5) {
        p.line([x, y], [x + 2, y + 2], 1, mix(c.body, INK, 0.2));
      }
    }
    p.polygon(
      [
        [38, 46],
        [44, 54],
        [46, 46],
      ],
      c.accent,
    );
    lobeFin(p, [32, 46], [37, 52], c.body, c.accent);
    p.polygon(
      [
        [2, 38],
        [8, 32],
        [20, 31],
        [24, 40],
        [20, 48],
        [8, 48],
        [2, 43],
      ],
      c.body,
    );
    p.line([2, 42], [15, 43], 1.5, INK);
    for (const x of [5, 9, 13] as const) {
      p.polygon(
        [
          [x - 0.8, 42],
          [x, 45],
          [x + 0.8, 42],
        ],
        WHITE,
      );
    }
    p.ellipse([12, 46], 8, 1.5, c.belly);
    p.line([20, 33], [20, 47], 1, mix(c.body, INK, 0.35));
    lobeFin(p, [18, 46], [24, 54], c.body, c.accent);
    p.eye([10, 36]);
  },
};
