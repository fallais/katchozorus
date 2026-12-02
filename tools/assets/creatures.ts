import type { CreatureType } from "../../src/domain/creature/creatureType";
import type { GrowthStage } from "../../src/domain/creature/species";
import { CREATURE_SHEET } from "../../src/presentation/game/sprites/sheetLayouts";
import { SPECIES, type SpeciesId } from "../../src/content/species";
import { INK, WHITE } from "./palette";
import { outline, Painter, shadeVolume, speckle, type Point } from "./painter";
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

interface Colors {
  readonly body: Rgba;
  readonly accent: Rgba;
  readonly belly: Rgba;
}

/** Recipes are authored in a 64-pixel design space and rendered at the sheet's resolution. */
const DESIGN_SIZE = 64;
const RESOLUTION = CREATURE_FRAME_SIZE / DESIGN_SIZE;

/**
 * Records which shape painted each pixel, so edges where a nearer body part overlaps a farther
 * one can get a contour line. Without those lines, legs and heads melt into the body.
 */
class CreaturePainter extends Painter {
  private readonly eyes: Point[] = [];
  private readonly parts: Int32Array;
  private readonly patches = new Set<number>();
  private part = 0;

  constructor(
    image: PixelImage,
    private readonly stageScale: number,
  ) {
    super(image, {
      scale: RESOLUTION * stageScale,
      anchor: [ANCHOR_X, ANCHOR_Y],
      origin: [ANCHOR_X * RESOLUTION, ANCHOR_Y * RESOLUTION],
    });
    this.parts = new Int32Array(image.width * image.height).fill(-1);
  }

  override fill(color: Rgba, inside: (x: number, y: number) => boolean): void {
    this.part += 1;
    if (color === this.patchColor) this.patches.add(this.part);
    for (let y = 0; y < this.image.height; y += 1) {
      for (let x = 0; x < this.image.width; x += 1) {
        if (!inside(x + 0.5, y + 0.5)) continue;
        this.image.set(x, y, color);
        this.parts[y * this.image.width + x] = this.part;
      }
    }
  }

  /** Shapes in this colour are markings on the skin, not separate body parts. */
  patchColor: Rgba | null = null;

  private contourParts(): void {
    const { width, height } = this.image;
    const contour: number[] = [];
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const own = this.parts[y * width + x] ?? -1;
        if (own < 0 || this.patches.has(own)) continue;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ] as const) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const other = this.parts[ny * width + nx] ?? -1;
          if (other >= 0 && other < own && !this.patches.has(other)) {
            contour.push(x, y);
            break;
          }
        }
      }
    }
    for (let i = 0; i < contour.length; i += 2) {
      const x = contour[i] ?? 0;
      const y = contour[i + 1] ?? 0;
      const color = this.image.get(x, y);
      if (color) this.image.set(x, y, mix(color, INK, 0.55));
    }
  }

  eye(position: Point): void {
    this.eyes.push(this.point(position));
  }

  finish(stage: GrowthStage, seed: number): void {
    const depth = Math.max(1, Math.round(RESOLUTION * this.stageScale));
    speckle(this.image, seed, 0.025, 0.12);
    shadeVolume(this.image, {
      highlightDepth: depth * 3,
      shadowDepth: depth * 5,
      highlight: 0.12,
      shadow: 0.16,
    });
    shadeVolume(this.image, { highlightDepth: depth, shadowDepth: depth + 1 });
    this.contourParts();
    outline(this.image);
    // Young creatures get proportionally bigger eyes, which reads as "baby" at a glance.
    const size = Math.round(RESOLUTION * (stage === "hatchling" ? 3 : 2.5));
    for (const [ex, ey] of this.eyes) {
      const x = Math.round(ex - size / 2);
      const y = Math.round(ey - size / 2);
      this.image.fillRect(x - 1, y - 1, size + 2, size + 2, INK);
      this.image.fillRect(x, y, size, size, WHITE);
      this.image.fillRect(x + 1, y + 1, size - 1, size - 1, INK);
      this.image.set(x + 1, y + 1, WHITE);
    }
  }
}

type Recipe = (p: CreaturePainter, c: Colors) => void;

const theropodLegs = (p: CreaturePainter, c: Colors): void => {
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
      const painter = new CreaturePainter(frame, STAGE_SCALE[stage]);
      painter.patchColor = colors.belly;
      RECIPES[species.id](painter, colors);
      painter.finish(stage, species.dexNumber);
      sheet.blit(frame, index * CREATURE_FRAME_SIZE, 0);
    });
    sheets.set(species.id, sheet);
  }
  return sheets;
}
