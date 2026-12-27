import type { MetadataRoute } from "next";
import { photos } from "@/data/site";
import { absoluteUrl, indexable, pageSeo, seoPaths } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable) return [];
  return seoPaths.map(path => ({
    url: absoluteUrl(path),
    ...(path !== "/privacy-policy" ? {
      images: (path === "/gallery" ? photos.map(p => p.id) : [pageSeo[path].image])
        .map(id => absoluteUrl(`/media/${id}.webp`)).concat(path === "/contact" ? [absoluteUrl("/media/maps-exterior.webp")] : []),
    } : {}),
  }));
}
