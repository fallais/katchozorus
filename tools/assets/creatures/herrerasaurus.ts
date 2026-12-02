import { curve } from "./parts";
import type { CreatureArt } from "./painter";
import { INK } from "../palette";
import { mix } from "../pixelImage";

export const herrerasaurus: CreatureArt = {
  palette: { body: "#5d4c46", accent: "#c8572c", belly: "#c4a48a" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    curve(
      p,
      [
        [42, 34],
        [52, 33],
        [62, 29],
      ],
      10,
      2,
      c.body,
    );
    p.line([36, 40], [32, 49], 4, far);
    p.line([32, 49], [33, 57], 3, far);
    p.rect(28, 57, 8, 3, far);
    p.ellipse([33, 36], 12, 8, c.body);
    p.ellipse([31, 41], 9, 2.5, c.belly);
    for (const x of [28, 34, 40]) p.line([x, 29], [x + 1, 34], 2, c.accent);
    p.ellipse([40, 39], 5, 8, c.body);
    p.line([40, 45], [37, 51], 4, c.body);
    p.line([37, 51], [40, 57], 3, c.body);
    p.rect(36, 57, 9, 3, c.body);
    p.line([23, 33], [17, 28], 7, c.body);
    p.line([24, 39], [21, 45], 2.5, c.body);
    p.line([21, 45], [18, 46], 1.5, c.accent);
    p.polygon(
      [
        [2, 26],
        [8, 23],
        [19, 22],
        [22, 26],
        [21, 31],
        [3, 30],
      ],
      c.body,
    );
    p.line([3, 28], [17, 29], 1, c.accent);
    p.eye([17, 25]);
  },
};
