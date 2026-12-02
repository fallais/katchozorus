import { theropodLegs, type CreatureArt } from "./painter";

export const baryonyx: CreatureArt = {
  draw: (p, c) => {
    p.polygon(
      [
        [40, 28],
        [62, 20],
        [62, 25],
        [44, 38],
      ],
      c.body,
    );
    theropodLegs(p, c);
    p.ellipse([32, 33], 13, 9, c.body);
    p.ellipse([30, 37], 9, 4, c.belly);
    p.polygon(
      [
        [18, 28],
        [26, 24],
        [28, 36],
        [22, 36],
      ],
      c.body,
    );
    p.polygon(
      [
        [2, 26],
        [14, 21],
        [22, 23],
        [22, 30],
        [2, 30],
      ],
      c.body,
    );
    p.line([26, 38], [22, 45], 3, c.body);
    p.polygon(
      [
        [20, 44],
        [17, 50],
        [23, 46],
      ],
      c.accent,
    );
    p.eye([16, 24]);
  },
};
