import test from "node:test";
import assert from "node:assert/strict";
import { getIndexingConfig, PRODUCTION_URL } from "../src/lib/indexing.ts";
import { pageMeta, seoPaths, lodgingSchema } from "../src/lib/seo.ts";

test("index production only, with preview guard and emergency override", () => {
  assert.deepEqual(getIndexingConfig({ VERCEL_ENV: "production" }), { origin: PRODUCTION_URL, indexable: true });
  assert.equal(getIndexingConfig({ VERCEL_ENV: "production", SITE_INDEXABLE: "0" }).indexable, false);
  for (const env of ["preview", "development", "staging"]) {
    assert.equal(getIndexingConfig({ VERCEL_ENV: env, SITE_INDEXABLE: "1" }).indexable, false);
  }
  assert.equal(getIndexingConfig({}).indexable, false);
  assert.equal(getIndexingConfig({ SITE_INDEXABLE: "1" }).indexable, true);
});

test("canonical origin is HTTPS and rejects invalid overrides", () => {
  assert.deepEqual(getIndexingConfig({ VERCEL_ENV: "production", SITE_URL: "https://example.com/" }), { origin: "https://example.com", indexable: true });
  for (const SITE_URL of ["http://example.com", "https://example.com/test", "https://u:p@example.com", "https://example.com/?x=1", "not a URL"]) {
    assert.deepEqual(getIndexingConfig({ VERCEL_ENV: "production", SITE_URL }), { origin: PRODUCTION_URL, indexable: false });
  }
});

test("eleven canonical routes have unique titles, descriptions and social images", () => {
  assert.equal(seoPaths.length, 11);
  assert.equal(new Set(seoPaths).size, 11);
  const titles = seoPaths.map(path => (pageMeta(path).title as {absolute: string}).absolute);
  assert.equal(new Set(titles).size, 11);
  assert.equal(new Set(seoPaths.map(path => pageMeta(path).description)).size, 11);
  for (const path of seoPaths) {
    const meta = pageMeta(path);
    assert.equal(new URL(String(meta.alternates?.canonical)).pathname, path);
    assert.ok(meta.openGraph?.images);
    assert.ok(meta.twitter?.images);
  }
  assert.match(titles[0], /Rhino Spot Resort.*Devchuli, Nawalpur/);
});

test("local schema contains real address, coordinates, media and site identity", () => {
  const [resort, site] = lodgingSchema["@graph"];
  assert.equal(resort["@type"], "Resort");
  assert.equal(resort.address?.addressCountry, "NP");
  assert.equal(resort.geo?.latitude, 27.6660902);
  assert.equal(resort.geo?.longitude, 84.2305278);
  assert.equal(resort.telephone, "+9779845716181");
  assert.ok(resort.logo?.endsWith("/media/logo.webp"));
  assert.ok(!("aggregateRating" in resort));
  assert.equal(site.publisher?.["@id"], resort["@id"]);
});

test("each canonical page is connected to the same verified resort and website entities", async () => {
  const { pageSchema } = await import("../src/lib/seo.ts");
  for (const path of seoPaths) {
    const schema = pageSchema(path);
    assert.equal(schema.url, pageMeta(path).alternates?.canonical);
    assert.equal(schema.about["@id"], lodgingSchema["@graph"][0]["@id"]);
    assert.equal(schema.isPartOf["@id"], lodgingSchema["@graph"][1]["@id"]);
    assert.equal(schema.inLanguage, "en-NP");
  }
});
