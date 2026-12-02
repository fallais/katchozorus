import type { CreatureType } from "../../src/domain/creature/creatureType";
import type { GrowthStage } from "../../src/domain/creature/species";
import { CREATURE_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { SPECIES, type SpeciesId } from "../../src/content/species";
import { INK, WHITE } from "./palette";
import { hex, mix, PixelImage, type Rgba } from "./pixelImage";

const CREATURE_FRAME_SIZE = CREATURE_SHEET.frameSize;

const ANCHOR_X = 32;
const ANCHOR_Y = 60;
const STAGE_SCALE: Readonly<Record<GrowthStage, number>> = {
  hatchling: 0.6,
  juvenile: 0.8,
  adult: 1,
};

const TYPE_COLORS: Readonly<Record<CreatureType, Rgba>> = {
  predator: hex("#c0503a"),
  herbivore: hex("#6aa84f"),
  armored: hex("#8d7b5a"),
  sky: hex("#e0a85a"),
  aquatic: hex("#3d85c6"),
  volcanic: hex("#e06633"),
  swamp: hex("#5b7f3a"),
  iceAge: hex("#9fc5e8"),
};

type Point = readonly [number, number];

interface Colors {
  readonly body: Rgba;
  readonly accent: Rgba;
  readonly belly: Rgba;
}

/** Rasterises shapes given in adult-sized design coordinates, scaled around the feet anchor. */
class Painter {
  private readonly eyes: Point[] = [];

  constructor(
    private readonly image: PixelImage,
    private readonly scale: number,
  ) {}

  private point([x, y]: Point): Point {
    return [ANCHOR_X + (x - ANCHOR_X) * this.scale, ANCHOR_Y + (y - ANCHOR_Y) * this.scale];
  }

  private fill(color: Rgba, inside: (x: number, y: number) => boolean): void {
    for (let y = 0; y < this.image.height; y += 1) {
      for (let x = 0; x < this.image.width; x += 1) {
        if (inside(x + 0.5, y + 0.5)) this.image.set(x, y, color);
      }
    }
  }

  ellipse(center: Point, rx: number, ry: number, color: Rgba): void {
    const [cx, cy] = this.point(center);
    const sx = Math.max(0.75, rx * this.scale);
    const sy = Math.max(0.75, ry * this.scale);
    this.fill(color, (x, y) => ((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2 <= 1);
  }

  polygon(points: readonly Point[], color: Rgba): void {
    const scaled = points.map((p) => this.point(p));
    this.fill(color, (x, y) => {
      let inside = false;
      for (let i = 0, j = scaled.length - 1; i < scaled.length; j = i, i += 1) {
        const [xi, yi] = scaled[i] as Point;
        const [xj, yj] = scaled[j] as Point;
        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    });
  }

  rect(x: number, y: number, width: number, height: number, color: Rgba): void {
    this.polygon(
      [
        [x, y],
        [x + width, y],
        [x + width, y + height],
        [x, y + height],
      ],
      color,
    );
  }

  line(from: Point, to: Point, thickness: number, color: Rgba): void {
    const [ax, ay] = this.point(from);
    const [bx, by] = this.point(to);
    const radius = Math.max(0.75, (thickness * this.scale) / 2);
    const dx = bx - ax;
    const dy = by - ay;
    const lengthSquared = dx * dx + dy * dy || 1;
    this.fill(color, (x, y) => {
      const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / lengthSquared));
      return Math.hypot(x - (ax + t * dx), y - (ay + t * dy)) <= radius;
    });
  }

  eye(position: Point): void {
    this.eyes.push(this.point(position));
  }

  finish(stage: GrowthStage): void {
    shade(this.image);
    outline(this.image);
    const size = stage === "hatchling" ? 3 : 2;
    for (const [ex, ey] of this.eyes) {
      const x = Math.round(ex) - 1;
      const y = Math.round(ey) - 1;
      this.image.fillRect(x - 1, y - 1, size + 2, size + 2, INK);
      this.image.fillRect(x, y, size, size, WHITE);
      this.image.fillRect(x, y, size - 1, size - 1, INK);
    }
  }
}

function shade(image: PixelImage): void {
  const source = new PixelImage(image.width, image.height);
  source.blit(image, 0, 0);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      const color = source.get(x, y);
      if (!color) continue;
      if (!source.get(x, y - 1)) image.set(x, y, mix(color, WHITE, 0.3));
      else if (!source.get(x, y + 1) || !source.get(x + 1, y + 1))
        image.set(x, y, mix(color, INK, 0.3));
    }
  }
}

function outline(image: PixelImage): void {
  const source = new PixelImage(image.width, image.height);
  source.blit(image, 0, 0);
  for (let y = 0; y < image.height; y += 1) {
    for (let x = 0; x < image.width; x += 1) {
      if (source.get(x, y)) continue;
      const touches = [
        [x - 1, y],
        [x + 1, y],
        [x, y - 1],
        [x, y + 1],
      ].some(([nx = 0, ny = 0]) => source.get(nx, ny) !== null);
      if (touches) image.set(x, y, INK);
    }
  }
}

type Recipe = (p: Painter, c: Colors) => void;

const theropodLegs = (p: Painter, c: Colors): void => {
  p.line([30, 42], [30, 57], 3, mix(c.body, INK, 0.25));
  p.rect(26, 57, 7, 3, mix(c.body, INK, 0.25));
  p.ellipse([38, 40], 6, 9, c.body);
  p.line([38, 46], [36, 57], 4, c.body);
  p.rect(30, 57, 10, 3, c.body);
};

const RECIPES: Readonly<Record<SpeciesId, Recipe>> = {
  stegosaurus: (p, c) => {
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
  baryonyx: (p, c) => {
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
  parasaurolophus: (p, c) => {
    p.polygon(
      [
        [46, 34],
        [62, 30],
        [62, 34],
        [48, 46],
      ],
      c.body,
    );
    p.line([24, 46], [24, 58], 3, mix(c.body, INK, 0.25));
    p.rect(40, 44, 7, 16, c.body);
    p.ellipse([34, 40], 15, 11, c.body);
    p.ellipse([32, 46], 11, 4, c.belly);
    p.polygon(
      [
        [16, 28],
        [24, 26],
        [28, 40],
        [20, 40],
      ],
      c.body,
    );
    p.line([16, 25], [40, 12], 5, c.accent);
    p.ellipse([14, 28], 7, 4, c.body);
    p.polygon(
      [
        [3, 30],
        [9, 26],
        [9, 32],
      ],
      c.belly,
    );
    p.eye([13, 27]);
  },
  compsognathus: (p, c) => {
    p.line([36, 42], [62, 30], 4, c.body);
    p.line([32, 46], [30, 57], 3, mix(c.body, INK, 0.25));
    p.rect(25, 57, 7, 2, mix(c.body, INK, 0.25));
    p.line([36, 46], [38, 57], 3, c.body);
    p.rect(35, 57, 7, 2, c.body);
    p.ellipse([32, 40], 10, 7, c.body);
    p.ellipse([30, 43], 6, 3, c.belly);
    p.line([25, 38], [18, 28], 4, c.body);
    p.ellipse([14, 26], 7, 4, c.body);
    p.polygon(
      [
        [4, 27],
        [10, 24],
        [10, 29],
      ],
      c.body,
    );
    p.line([26, 42], [24, 47], 2, c.body);
    p.line([34, 34], [36, 46], 1, c.accent);
    p.line([38, 35], [40, 44], 1, c.accent);
    p.eye([13, 25]);
  },
  pteranodon: (p, c) => {
    p.polygon(
      [
        [30, 34],
        [2, 22],
        [4, 30],
        [26, 44],
      ],
      c.belly,
    );
    p.polygon(
      [
        [34, 34],
        [62, 22],
        [60, 30],
        [38, 44],
      ],
      c.belly,
    );
    p.line([30, 34], [2, 22], 2, c.body);
    p.line([34, 34], [62, 22], 2, c.body);
    p.line([30, 46], [28, 54], 2, c.body);
    p.line([34, 46], [36, 54], 2, c.body);
    p.ellipse([32, 38], 5, 9, c.body);
    p.polygon(
      [
        [33, 24],
        [50, 14],
        [36, 28],
      ],
      c.accent,
    );
    p.polygon(
      [
        [26, 25],
        [6, 30],
        [27, 29],
      ],
      c.accent,
    );
    p.ellipse([30, 26], 5, 4, c.body);
    p.eye([30, 25]);
  },
  protoceratops: (p, c) => {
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
  ankylosaurus: (p, c) => {
    p.line([50, 46], [57, 42], 3, c.body);
    p.ellipse([58, 41], 4, 3, c.accent);
    for (const [x, y, w, h] of [
      [14, 50, 5, 10],
      [20, 51, 4, 9],
      [38, 51, 4, 9],
      [44, 50, 5, 10],
    ] as const) {
      p.rect(x, y, w, h, c.body);
    }
    p.polygon(
      [
        [12, 44],
        [5, 41],
        [12, 48],
      ],
      c.accent,
    );
    p.polygon(
      [
        [50, 44],
        [57, 47],
        [50, 49],
      ],
      c.accent,
    );
    p.ellipse([31, 46], 20, 10, c.body);
    for (const x of [16, 23, 30, 37, 44]) p.ellipse([x, 39], 3, 2, c.accent);
    p.ellipse([9, 50], 6, 4, c.body);
    p.eye([7, 49]);
  },
  cryolophosaurus: (p, c) => {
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
  dimetrodon: (p, c) => {
    const sail: Point[] = [];
    for (let angle = 0; angle <= Math.PI; angle += Math.PI / 16) {
      sail.push([32 + Math.cos(angle) * 16, 46 - Math.sin(angle) * 18]);
    }
    p.polygon(sail, c.accent);
    for (let x = 20; x <= 44; x += 5)
      p.line([x, 46], [x, 46 - Math.sqrt(1 - ((x - 32) / 16) ** 2) * 17], 1, c.body);
    p.line([46, 50], [62, 54], 3, c.body);
    for (const [from, to] of [
      [
        [20, 50],
        [16, 58],
      ],
      [
        [26, 51],
        [28, 58],
      ],
      [
        [38, 51],
        [36, 58],
      ],
      [
        [44, 50],
        [48, 58],
      ],
    ] as const) {
      p.line(from, to, 3, c.body);
    }
    p.ellipse([32, 49], 17, 6, c.body);
    p.ellipse([30, 52], 12, 2, c.belly);
    p.ellipse([10, 48], 7, 5, c.body);
    p.eye([9, 46]);
  },
};

export function drawCreatureSheets(): ReadonlyMap<SpeciesId, PixelImage> {
  const sheets = new Map<SpeciesId, PixelImage>();
  for (const species of SPECIES) {
    const body = TYPE_COLORS[species.types[0]];
    const accentType = species.types[1];
    const colors: Colors = {
      body,
      accent: accentType ? TYPE_COLORS[accentType] : mix(body, INK, 0.45),
      belly: mix(body, WHITE, 0.4),
    };
    const sheet = new PixelImage(
      CREATURE_FRAME_SIZE * CREATURE_SHEET.stages.length,
      CREATURE_FRAME_SIZE,
    );
    CREATURE_SHEET.stages.forEach((stage, index) => {
      const frame = new PixelImage(CREATURE_FRAME_SIZE, CREATURE_FRAME_SIZE);
      const painter = new Painter(frame, STAGE_SCALE[stage]);
      RECIPES[species.id](painter, colors);
      painter.finish(stage);
      sheet.blit(frame, index * CREATURE_FRAME_SIZE, 0);
    });
    sheets.set(species.id, sheet);
  }
  return sheets;
}
