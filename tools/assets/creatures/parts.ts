import type { Point } from "../painter";
import type { Rgba } from "../pixelImage";
import type { CreaturePainter } from "./painter";

/** A limb, tail or neck segment that narrows from `startWidth` at `from` to `endWidth` at `to`. */
export function taper(
  p: CreaturePainter,
  from: Point,
  to: Point,
  startWidth: number,
  endWidth: number,
  color: Rgba,
): void {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy) || 1;
  const nx = -dy / length;
  const ny = dx / length;
  const a = startWidth / 2;
  const b = endWidth / 2;
  p.polygon(
    [
      [from[0] + nx * a, from[1] + ny * a],
      [to[0] + nx * b, to[1] + ny * b],
      [to[0] - nx * b, to[1] - ny * b],
      [from[0] - nx * a, from[1] - ny * a],
    ],
    color,
  );
}

/**
 * A smooth tapered body along a path, e.g. a sauropod neck or a long tail. The width shrinks
 * linearly from the first point to the last; joints are rounded so segments blend together.
 */
export function curve(
  p: CreaturePainter,
  path: readonly Point[],
  startWidth: number,
  endWidth: number,
  color: Rgba,
): void {
  const segments = path.length - 1;
  for (let i = 0; i < segments; i += 1) {
    const from = path[i];
    const to = path[i + 1];
    if (from === undefined || to === undefined) continue;
    const w0 = startWidth + ((endWidth - startWidth) * i) / segments;
    const w1 = startWidth + ((endWidth - startWidth) * (i + 1)) / segments;
    taper(p, from, to, w0, w1, color);
    if (i > 0) p.ellipse(from, w0 / 2, w0 / 2, color);
  }
}

/** Upward-pointing triangles along a back, e.g. spikes, plates or a sail's ridge. */
export function spikeRow(
  p: CreaturePainter,
  bases: readonly (readonly [x: number, y: number, height: number])[],
  width: number,
  color: Rgba,
): void {
  for (const [x, y, height] of bases) {
    p.polygon(
      [
        [x - width / 2, y],
        [x, y - height],
        [x + width / 2, y],
      ],
      color,
    );
  }
}

/** A straight leg with a flat foot resting on the ground line. */
export function pillarLeg(
  p: CreaturePainter,
  x: number,
  top: number,
  width: number,
  color: Rgba,
  ground: number = 60,
): void {
  p.rect(x, top, width, ground - top - 2, color);
  p.rect(x - 1, ground - 3, width + 2, 3, color);
}
