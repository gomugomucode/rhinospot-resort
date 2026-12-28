import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import sharp from "sharp";
import { photos } from "../src/data/site.ts";
import { pageMeta } from "../src/lib/seo.ts";

test("all published photos are real-file WebPs with accurate dimensions, no tiny thumbnails and a bounded size", async () => {
  const assetPaths = photos.map(p => `public/media/${p.id}.webp`);
  const manifest = JSON.parse(readFileSync("docs/media-manifest.json", "utf8")) as {path:string, source:string}[];
  assert.equal(new Set(assetPaths).size, assetPaths.length);
  for (const p of photos) {
    const assetPath = `public/media/${p.id}.webp`;
    const m = await sharp(assetPath).metadata();
    assert.equal(m.format, "webp", assetPath);
    assert.equal(m.width, p.width, assetPath);
    assert.equal(m.height, p.height, assetPath);
    assert.ok(Math.min(p.width,p.height) >= 1000, `Low-resolution photograph: ${assetPath}`);
    assert.ok(statSync(assetPath).size <= 500 * 1024, `Overweight image: ${assetPath}`);
    assert.ok(manifest.some(entry => entry.path === assetPath && /https:\/\/(www\.facebook\.com|www\.google\.com)\//.test(entry.source)), `Missing official source: ${assetPath}`);
  }
  assert.deepEqual(readdirSync("public/media").sort(), [...photos.map(p => p.id + ".webp"), "logo.webp"].sort());
  const social = pageMeta("/").openGraph?.images;
  assert.ok(Array.isArray(social));
  assert.match(String((social[0] as {url:string}).url), /machan-night\.webp$/);
});
