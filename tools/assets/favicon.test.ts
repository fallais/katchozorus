import { PNG } from "pngjs";
import { describe, expect, it } from "vitest";
import { drawFavicon, icoOf, scaled } from "./favicon";

describe("favicon", () => {
  it("scales pixel for pixel, centred on the dark ground when padded", () => {
    const icon = drawFavicon();
    const apple = scaled(icon, 11, 180);
    expect([apple.width, apple.height]).toEqual([180, 180]);
    expect(apple.get(0, 0)).toEqual(apple.get(179, 179));
    expect(scaled(icon, 2).get(10, 10)).toEqual(icon.get(5, 5));
  });

  it("writes an .ico whose directory points at each PNG", () => {
    const sizes = [1, 2, 3].map((factor) => scaled(drawFavicon(), factor));
    const ico = icoOf(sizes);
    expect(ico.readUInt16LE(2)).toBe(1);
    expect(ico.readUInt16LE(4)).toBe(3);
    sizes.forEach((image, index) => {
      const entry = 6 + 16 * index;
      expect(ico.readUInt8(entry)).toBe(image.width);
      const offset = ico.readUInt32LE(entry + 12);
      const length = ico.readUInt32LE(entry + 8);
      const png = PNG.sync.read(ico.subarray(offset, offset + length));
      expect([png.width, png.height]).toEqual([image.width, image.height]);
    });
  });
});
