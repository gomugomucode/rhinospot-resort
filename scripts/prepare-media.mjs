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

// Critical images are encoded during the build, not on a visitor's first request.
// Use the same center crop on inner pages as the CSS cover presentation.
const priority = new URL("priority/", output);
await mkdir(priority, { recursive: true });
const home = new URL("machan-night.webp", input);
const homeMetadata = await sharp(home.pathname).metadata();
const mobileHeight = Math.round(homeMetadata.width * 3 / 4);
const mobileFrame = await sharp(home.pathname).extract({
  left: 0, top: Math.round((homeMetadata.height - mobileHeight) * 0.75),
  width: homeMetadata.width, height: mobileHeight,
}).toBuffer();
async function encodeVariants(source, stem, widths) {
  for (const width of widths) {
    const base = sharp(source).resize({ width, withoutEnlargement: true });
    await Promise.all([
      base.clone().avif({ quality: 57, effort: 3 }).toFile(new URL(stem + "-" + width + ".avif", priority).pathname),
      base.clone().webp({ quality: 82, effort: 4 }).toFile(new URL(stem + "-" + width + ".webp", priority).pathname),
    ]);
  }
}
await encodeVariants(mobileFrame, "machan-night-mobile", [480, 720, 960, 1200]);
await encodeVariants(home.pathname, "machan-night-original", [480, 720, 960, 1280]);
for (const id of ["property", "room-twin", "rhino", "restaurant", "celebration"]) {
  await encodeVariants(new URL(id + "-4x3.webp", output).pathname, id + "-4x3", [480, 720, 960, 1200]);
}
console.log("Pre-encoded AVIF and WebP priority photo variants.");
