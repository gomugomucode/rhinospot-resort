import { photo, type PhotoId } from "@/data/site";

const mobile = "(max-width: 900px)";
const desktop = "(min-width: 901px)";
const mobileWidths = [480, 720, 960, 1200];
const desktopWidths = [480, 720, 960, 1280];
type Format = "avif" | "webp";
const url = (stem: string, width: number, format: Format) => `/media-display/priority/${stem}-${width}.${format}`;
const variants = (stem: string, widths: number[], format: Format) =>
  widths.map(width => `${url(stem, width, format)} ${width}w`).join(", ");

/** Art-directed, responsive LCP images encoded at build time from approved real photos. */
export function PriorityPhoto({ id, className, sizes }: { id: PhotoId; className: string; sizes: string }) {
  const p = photo(id);
  const hero = id === "machan-night" && className === "hero-photo";
  const stem = hero ? "machan-night-original" : id + "-4x3";
  const widths = hero ? desktopWidths : mobileWidths;
  const avif = variants(stem, widths, "avif");
  const webp = variants(stem, widths, "webp");
  return <div className={"picture priority-picture " + className}>
    {hero && <link rel="preload" as="image" type="image/avif" media={mobile} imageSrcSet={variants("machan-night-mobile", mobileWidths, "avif")} imageSizes="100vw"/>}
    <link rel="preload" as="image" type="image/avif" media={hero ? desktop : undefined} imageSrcSet={avif} imageSizes={sizes}/>
    <picture>
      {hero && <source media={mobile} type="image/avif" srcSet={variants("machan-night-mobile", mobileWidths, "avif")} sizes="100vw"/>}
      {hero && <source media={mobile} type="image/webp" srcSet={variants("machan-night-mobile", mobileWidths, "webp")} sizes="100vw"/>}
      <source type="image/avif" srcSet={avif} sizes={sizes}/>
      {/* @next/next/no-img-element -- Build-time optimized responsive AVIF/WebP, with art direction and no runtime encoder. */}
      <img src={url(stem, 720, "webp")} srcSet={webp} sizes={sizes} alt={p.alt} width={hero ? p.width : 1200} height={hero ? p.height : 900} fetchPriority="high" loading="eager" decoding="async"/>
    </picture>
  </div>;
}
