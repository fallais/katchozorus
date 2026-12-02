import { INK } from "../palette";
import type { Point } from "../painter";
import { mix } from "../pixelImage";
import type { CreatureArt } from "./painter";

const SHELL_CENTER: Point = [34, 50];
const SHELL_RX = 21;
const SHELL_RY = 22;

const hexagon = ([cx, cy]: Point, r: number): Point[] =>
  Array.from({ length: 6 }, (_, i): Point => {
    const angle = (Math.PI / 3) * i;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  });

const insideShell = ([x, y]: Point, margin: number): boolean =>
  y < SHELL_CENTER[1] - margin &&
  ((x - SHELL_CENTER[0]) / (SHELL_RX - margin)) ** 2 +
    ((y - SHELL_CENTER[1]) / (SHELL_RY - margin)) ** 2 <=
    1;

export const glyptodon: CreatureArt = {
  palette: { body: "#8f7b5b", accent: "#5c4b35", belly: "#b9a57f" },
  draw: (p, c) => {
    const far = mix(c.body, INK, 0.3);
    p.rect(20, 50, 6, 8, far);
    p.rect(19, 57, 8, 3, far);
    p.rect(42, 50, 6, 8, far);
    p.rect(41, 57, 8, 3, far);
    for (let i = 0; i < 4; i += 1) {
      p.ellipse([53 + i * 2.6, 48 + i * 1.4], 1.8, 4.2 - i * 0.7, i % 2 === 0 ? c.accent : c.body);
    }
    const shell: Point[] = [];
    for (let a = 0; a <= Math.PI; a += Math.PI / 24) {
      shell.push([
        SHELL_CENTER[0] + Math.cos(a) * SHELL_RX,
        SHELL_CENTER[1] - Math.sin(a) * SHELL_RY,
      ]);
    }
    p.polygon(shell, c.accent);
    for (let col = 0; col < 11; col += 1) {
      for (let row = 0; row < 6; row += 1) {
        const center: Point = [15 + col * 3.9, 47 - row * 4.5 - (col % 2) * 2.25];
        if (insideShell(center, 2)) p.polygon(hexagon(center, 2.2), c.body);
      }
    }
    p.rect(13, 48, 42, 3, mix(c.accent, INK, 0.2));
    p.rect(24, 51, 7, 6, c.body);
    p.rect(23, 56, 9, 4, c.body);
    p.rect(44, 51, 7, 6, c.body);
    p.rect(43, 56, 9, 4, c.body);
    p.polygon(
      [
        [6, 44],
        [12, 39],
        [16, 42],
        [16, 50],
        [10, 52],
        [5, 49],
      ],
      c.body,
    );
    p.polygon(
      [
        [7, 43],
        [12, 38.5],
        [16, 41.5],
        [13, 42],
      ],
      c.accent,
    );
    p.eye([10, 45]);
  },
};
