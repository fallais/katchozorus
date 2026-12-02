import { Scene } from "phaser";
import { SCREEN_HEIGHT, SCREEN_WIDTH, TILE_SIZE } from "../display";

export class BootScene extends Scene {
  constructor() {
    super("Boot");
  }

  create(): void {
    const grid = this.add.graphics();
    for (let y = 0; y < SCREEN_HEIGHT; y += TILE_SIZE) {
      for (let x = 0; x < SCREEN_WIDTH; x += TILE_SIZE) {
        const even = (x / TILE_SIZE + y / TILE_SIZE) % 2 === 0;
        grid.fillStyle(even ? 0x306230 : 0x8bac0f);
        grid.fillRect(x, y, TILE_SIZE, TILE_SIZE);
      }
    }
    grid.lineStyle(1, 0x0f380f);
    grid.strokeRect(0.5, 0.5, SCREEN_WIDTH - 1, SCREEN_HEIGHT - 1);
  }
}
