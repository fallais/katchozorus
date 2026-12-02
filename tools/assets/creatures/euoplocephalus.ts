import { INK, WHITE } from "../palette";
import { mix } from "../pixelImage";
import { pillarLeg, spikeRow, taper } from "./parts";
import type { CreatureArt } from "./painter";

export const euoplocephalus: CreatureArt = {
  palette: { body: "#857356", accent: "#584833", belly: "#cdb98f" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.25);
    const bone = mix(c.belly, WHITE, 0.3);
    pillarLeg(p, 20, 48, 5, far);
    pillarLeg(p, 44, 48, 5, far);
    taper(p, [50, 46], [57, 42], 6, 3, c.body);
    p.ellipse([58, 42], 4, 3.5, c.accent);
    spikeRow(
      p,
      [
        [18, 37, 4],
        [26, 34, 5],
        [34, 33, 5],
        [42, 34, 5],
        [49, 38, 4],
      ],
      4,
      bone,
    );
    p.ellipse([34, 45], 19, 11, c.body);
    p.ellipse([34, 52], 14, 3, c.belly);
    for (const x of [22, 30, 38, 46]) {
      const top = 45 - 11 * Math.sqrt(Math.max(0, 1 - ((x - 34) / 19) ** 2));
      for (let y = top + 3; y < 51; y += 4) p.ellipse([x, y], 2.2, 1.6, c.accent);
    }
    pillarLeg(p, 16, 50, 6, c.body);
    pillarLeg(p, 40, 50, 6, c.body);
    p.polygon(
      [
        [16, 44],
        [21, 46],
        [16, 48],
      ],
      bone,
    );
    p.polygon(
      [
        [3, 51],
        [5, 45],
        [12, 43],
        [18, 46],
        [17, 53],
        [7, 54],
      ],
      c.body,
    );
    p.polygon(
      [
        [7, 45],
        [12, 44],
        [12, 46],
      ],
      c.accent,
    );
    p.eye([10, 48]);
  },
};
