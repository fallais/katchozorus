import type { CreatureArt } from "./painter";

export const stegosaurus: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [46, 38],
        [62, 30],
        [62, 35],
        [48, 46],
      ],
      c.body,
    );
    p.polygon(
      [
        [56, 32],
        [58, 24],
        [60, 31],
      ],
      c.accent,
    );
    p.polygon(
      [
        [59, 31],
        [62, 25],
        [62, 32],
      ],
      c.accent,
    );
    for (const [x, h] of [
      [18, 8],
      [25, 11],
      [32, 12],
      [39, 10],
      [46, 7],
    ] as const) {
      p.polygon(
        [
          [x - 4, 34],
          [x, 34 - h],
          [x + 4, 34],
        ],
        c.accent,
      );
    }
    p.ellipse([32, 40], 17, 10, c.body);
    p.ellipse([32, 45], 13, 4, c.belly);
    for (const [x, y, h] of [
      [18, 44, 16],
      [24, 46, 14],
      [38, 46, 14],
      [44, 44, 16],
    ] as const) {
      p.rect(x, y, 5, h, c.body);
    }
    p.polygon(
      [
        [10, 46],
        [18, 38],
        [22, 46],
        [14, 50],
      ],
      c.body,
    );
    p.ellipse([8, 49], 6, 4, c.body);
    p.eye([6, 48]);
  },
};
