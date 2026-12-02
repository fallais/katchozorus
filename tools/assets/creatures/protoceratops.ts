import type { CreatureArt } from "./painter";

export const protoceratops: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [46, 40],
        [60, 40],
        [48, 48],
      ],
      c.body,
    );
    for (const [x, y, w, h] of [
      [22, 48, 5, 12],
      [28, 49, 4, 11],
      [40, 49, 4, 11],
      [46, 48, 5, 12],
    ] as const) {
      p.rect(x, y, w, h, c.body);
    }
    p.ellipse([36, 44], 15, 9, c.body);
    p.ellipse([36, 49], 11, 3, c.belly);
    p.ellipse([20, 36], 8, 10, c.accent);
    p.ellipse([14, 44], 7, 6, c.body);
    p.polygon(
      [
        [3, 46],
        [9, 40],
        [10, 50],
      ],
      c.belly,
    );
    p.eye([14, 42]);
  },
};
