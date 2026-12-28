// Create display-only crops from the approved, high-resolution source photographs.
// Originals remain in public/media for gallery lightboxes, sharing and image indexing.
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
const input = new URL("../public/media/", import.meta.url);
const output = new URL("../public/media-display/", import.meta.url);
await mkdir(output, { recursive: true });
for (const file of (await readdir(input)).filter(f => f.endsWith(".webp") && f !== "logo.webp")) {
  const source = new URL(file, input);
  const data = await sharp(source.pathname).metadata();
  const width = Math.min(1200, data.width, Math.floor(data.height * 4 / 3));
  const dest = new URL(file.replace(".webp", "-4x3.webp"), output);
  await sharp(source.pathname)
    .resize({ width, height: Math.round(width * 3 / 4), fit: "cover", position: "centre", withoutEnlargement: true })
    .webp({ quality: 86, effort: 5 })
    .toFile(dest.pathname);
}
console.log("Prepared responsive display crops from original resort photography.");
