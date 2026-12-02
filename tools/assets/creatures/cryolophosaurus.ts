import { theropodLegs, type CreatureArt } from "./painter";

export const cryolophosaurus: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [40, 30],
        [62, 24],
        [62, 29],
        [44, 40],
      ],
      c.body,
    );
    theropodLegs(p, c);
    p.ellipse([32, 35], 12, 9, c.body);
    p.ellipse([30, 39], 8, 4, c.belly);
    p.polygon(
      [
        [18, 28],
        [25, 26],
        [28, 38],
        [22, 38],
      ],
      c.body,
    );
    p.polygon(
      [
        [11, 22],
        [13, 13],
        [19, 12],
        [21, 22],
      ],
      c.accent,
    );
    p.polygon(
      [
        [6, 26],
        [14, 21],
        [22, 23],
        [22, 31],
        [6, 31],
      ],
      c.body,
    );
    p.line([26, 40], [22, 46], 3, c.body);
    p.eye([15, 25]);
  },
};
