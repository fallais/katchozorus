import { GROWTH_STAGES, type GrowthStage } from "@/domain/creature/species";
import { CREATURE_SHEET } from "@/presentation/game/sprites/sheetLayouts";

export const FRAME: number = CREATURE_SHEET.frameSize;

export interface CreatureFrame {
  readonly speciesId: string;
  readonly stage: GrowthStage;
}

/**
 * Where the parts of a creature lie in its frame, read from the drawing itself, so any sprite can
 * be animated without hand-made rigs. Creatures face left: the head is on the left.
 */
export interface Anatomy {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  /** First row of the legs, or of the flippers. */
  readonly legTop: number;
  /** Between the front and the back legs. */
  readonly midX: number;
  /** Left of this column, the neck and head sway. */
  readonly neckX: number;
  /** Right of this column, the tail sways. */
  readonly tailX: number;
}

export interface LoadedFrame {
  readonly frame: CreatureFrame;
  readonly pixels: ImageData;
  readonly anatomy: Anatomy;
}

const ANATOMY_FLOATS = 8;

async function loadSheet(assetsBaseUrl: string, speciesId: string): Promise<ImageBitmap> {
  const response = await fetch(`${assetsBaseUrl}assets/sprites/creatures/${speciesId}.png`);
  if (!response.ok) throw new Error(`No sprite sheet for ${speciesId} (${response.status})`);
  return createImageBitmap(await response.blob());
}

function framePixels(sheet: ImageBitmap, stage: GrowthStage): ImageData {
  const canvas = new OffscreenCanvas(FRAME, FRAME);
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (context === null) throw new Error("No 2D canvas to read sprites with");
  context.drawImage(sheet, -GROWTH_STAGES.indexOf(stage) * FRAME, 0);
  return context.getImageData(0, 0, FRAME, FRAME);
}

const opaque = (pixels: ImageData, x: number, y: number): boolean =>
  (pixels.data[(y * FRAME + x) * 4 + 3] ?? 0) >= 128;

export function anatomyOf(pixels: ImageData): Anatomy {
  const widths: number[] = [];
  let left = FRAME;
  let right = -1;
  let top = FRAME;
  let bottom = -1;
  for (let y = 0; y < FRAME; y += 1) {
    let count = 0;
    for (let x = 0; x < FRAME; x += 1) {
      if (!opaque(pixels, x, y)) continue;
      count += 1;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    widths.push(count);
  }
  if (bottom < 0) throw new Error("A creature frame is empty");
  const widest = Math.max(...widths);
  const height = bottom - top + 1;
  // Legs are the narrow rows under the body: climb from the feet until a row is mostly body.
  let legTop = bottom;
  while (legTop > top && (widths[legTop - 1] ?? 0) < widest * 0.5) legTop -= 1;
  legTop = Math.min(Math.max(legTop, bottom - Math.round(height * 0.45)), bottom - 1);
  let legLeft = right;
  let legRight = left;
  for (let x = left; x <= right; x += 1) {
    if (!opaque(pixels, x, bottom) && !opaque(pixels, x, bottom - 1)) continue;
    legLeft = Math.min(legLeft, x);
    legRight = Math.max(legRight, x);
  }
  const width = right - left + 1;
  return {
    left,
    top,
    right,
    bottom,
    legTop,
    midX: legRight >= legLeft ? (legLeft + legRight) / 2 : left + width / 2,
    neckX: left + width * 0.33,
    tailX: right - width * 0.22,
  };
}

/** Loads frames from the sheets under `assetsBaseUrl`, which ends with a slash. */
export async function loadFrames(
  assetsBaseUrl: string,
  frames: readonly CreatureFrame[],
): Promise<LoadedFrame[]> {
  const sheets = new Map<string, Promise<ImageBitmap>>();
  const sheetOf = (speciesId: string): Promise<ImageBitmap> => {
    const known = sheets.get(speciesId);
    if (known !== undefined) return known;
    const loading = loadSheet(assetsBaseUrl, speciesId);
    sheets.set(speciesId, loading);
    return loading;
  };
  const loaded = await Promise.all(
    frames.map(async (frame) => {
      const pixels = framePixels(await sheetOf(frame.speciesId), frame.stage);
      return { frame, pixels, anatomy: anatomyOf(pixels) };
    }),
  );
  for (const sheet of sheets.values()) (await sheet).close();
  return loaded;
}

/** Every frame as one layer of a texture array, in the order given. */
export function frameTexture(device: GPUDevice, frames: readonly LoadedFrame[]): GPUTexture {
  const texture = device.createTexture({
    label: "creature frames",
    size: [FRAME, FRAME, Math.max(1, frames.length)],
    format: "rgba8unorm",
    usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST,
  });
  frames.forEach(({ pixels }, layer) => {
    device.queue.writeTexture(
      { texture, origin: [0, 0, layer] },
      pixels.data,
      { bytesPerRow: FRAME * 4, rowsPerImage: FRAME },
      [FRAME, FRAME, 1],
    );
  });
  return texture;
}

export function anatomyData(frames: readonly LoadedFrame[]): Float32Array<ArrayBuffer> {
  const data = new Float32Array(Math.max(1, frames.length) * ANATOMY_FLOATS);
  frames.forEach(({ anatomy: a }, i) => {
    data.set(
      [a.left, a.top, a.right, a.bottom, a.legTop, a.midX, a.neckX, a.tailX],
      i * ANATOMY_FLOATS,
    );
  });
  return data;
}
