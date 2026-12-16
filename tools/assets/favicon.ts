import { PNG } from "pngjs";
import { INK, WHITE } from "./palette";
import { hex, PixelImage, type Rgba } from "./pixelImage";

/** The site's own colours: the page background and the green of its buttons. */
const NIGHT = hex("#0b0f0b");
const LEAF = hex("#9bd36a");
const LEAF_DARK = hex("#5f9a3c");
const LEAF_LIGHT = hex("#c8ec9e");

const HEAD = [
  ".BBBBBBBBBBBBBB.",
  "BBBBBBBBBBBBBBBB",
  "BBBBOOOOOOBBBBBB",
  "BBBOLLGGGGOOOBBB",
  "BBOLGDDGGGGGPOBB",
  "BBOGGWPGGGGGGGOB",
  "BOGGGPPGGGGGGGOB",
  "BOGGGGGGGGOWOWOB",
  "BOGGGGGGGOBBBBBB",
  "BOGGGGGGGGOWOWOB",
  "BODGGGGGGGGGGOBB",
  "BBODGGGGGGGOOBBB",
  "BBODDGGOOOOBBBBB",
  "BBODDGGOBBBBBBBB",
  "BBODDGGOBBBBBBBB",
  ".BBBBBBBBBBBBBB.",
];

const LEGEND: Readonly<Record<string, Rgba | null>> = {
  ".": null,
  B: NIGHT,
  O: INK,
  G: LEAF,
  D: LEAF_DARK,
  L: LEAF_LIGHT,
  W: WHITE,
  P: INK,
};

/** A green theropod's head on the site's dark ground, 16 pixels square. */
export function drawFavicon(): PixelImage {
  const image = new PixelImage(16, 16);
  image.pattern(0, 0, HEAD, LEGEND);
  return image;
}

/** Each pixel as a `factor`-wide square, so the art stays crisp at any size. */
export function scaled(
  source: PixelImage,
  factor: number,
  size = source.width * factor,
): PixelImage {
  const image = new PixelImage(size, size);
  const offset = Math.floor((size - source.width * factor) / 2);
  if (offset > 0) image.fillRect(0, 0, size, size, NIGHT);
  for (let y = 0; y < source.height; y += 1) {
    for (let x = 0; x < source.width; x += 1) {
      const color = source.get(x, y) ?? (offset > 0 ? NIGHT : null);
      if (color) image.fillRect(offset + x * factor, offset + y * factor, factor, factor, color);
    }
  }
  return image;
}

const pngOf = (image: PixelImage): Buffer => {
  const png = new PNG({ width: image.width, height: image.height });
  png.data.set(image.data);
  return PNG.sync.write(png);
};

/** An .ico holding PNG images, which every browser that reads .ico files accepts. */
export function icoOf(images: readonly PixelImage[]): Buffer {
  const pngs = images.map(pngOf);
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((image, index) => {
    const entry = 6 + 16 * index;
    const data = pngs[index];
    if (data === undefined) throw new Error("Missing icon image");
    // 256 is written as 0 in an .ico directory.
    header.writeUInt8(image.width % 256, entry);
    header.writeUInt8(image.height % 256, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...pngs]);
}
