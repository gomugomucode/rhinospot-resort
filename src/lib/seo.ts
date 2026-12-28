import type { Metadata } from "next";
import { business, photos, type PhotoId } from "../data/site.ts";
import { indexingConfig } from "./indexing.ts";

export const indexable = indexingConfig.indexable;
export function siteUrl(): URL { return new URL(indexingConfig.origin); }
export function absoluteUrl(path: string): string { return new URL(path, siteUrl()).href; }

type SeoEntry = { title: string; description: string; image: PhotoId; label: string };
/** The sitemap and page metadata are derived from one canonical route inventory. */
export const pageSeo = {
  "/": {
    title: "Rhino Spot Resort | Nature Stay in Devchuli, Nawalpur",
    description: "Discover Rhino Spot Resort in Kujauli, Devchuli, Nawalpur, Nepal. Explore machan towers, lodge and villa stays, jungle safari, dining and celebrations.",
    image: "machan-night", label: "Home",
  },
  "/about": {
    title: "About our resort in Devchuli, Nawalpur",
    description: "Meet Rhino Spot Resort & Kalij Farm in Devchuli-17, Kujauli, Nawalpur. Discover our observation towers, natural surroundings and Nepali hospitality.",
    image: "property", label: "About",
  },
  "/stay": {
    title: "Lodge & villa accommodation in Nawalpur",
    description: "Explore real guest accommodation photographs at Rhino Spot Resort, Devchuli. Enquire directly about lodge and villa availability, rooms and rates.",
    image: "room-twin", label: "Stay",
  },
  "/experiences": {
    title: "Jungle safari & wildlife in Nawalpur",
    description: "Explore Rhino Spot Resort's signature machan towers, wildlife observation and national park safari. Enquire about safari arrangements in Devchuli.",
    image: "rhino", label: "Experiences",
  },
  "/dining": {
    title: "Restaurant & bar in Devchuli, Nawalpur",
    description: "Discover the restaurant, bar, outdoor dining and local Nepali food at Rhino Spot Resort in Kujauli. Contact the resort for the current menu.",
    image: "local-meal", label: "Dining",
  },
  "/events": {
    title: "Events & celebrations in Nawalpur",
    description: "Plan a family celebration, private party or group gathering at Rhino Spot Resort in Devchuli, Nawalpur. Enquire directly about arrangements.",
    image: "celebration", label: "Events",
  },
  "/packages": {
    title: "Nature getaways & safari stay packages",
    description: "Plan a tailored stay, jungle safari, family getaway or group visit at Rhino Spot Resort in Nawalpur. Ask the team for current packages and rates.",
    image: "property", label: "Packages",
  },
  "/gallery": {
    title: "Resort photos & wildlife videos",
    description: "View authentic Rhino Spot Resort photographs and official video posts from Devchuli, Nawalpur, including machan towers, rooms, dining and wildlife.",
    image: "machan-night", label: "Gallery",
  },
  "/contact": {
    title: "Contact & directions to Devchuli-17, Kujauli",
    description: "Find Rhino Spot Resort in Devchuli-17, Kujauli, Nawalpur, Nepal. Get Google Maps directions, phone numbers, email and WhatsApp contact details.",
    image: "maps-exterior", label: "Contact",
  },
  "/booking": {
    title: "Booking enquiries in Devchuli, Nawalpur",
    description: "Enquire directly about staying at Rhino Spot Resort in Nawalpur. Confirm room availability, rates, dates and jungle safari arrangements with our team.",
    image: "property", label: "Booking",
  },
  "/privacy-policy": {
    title: "Privacy policy",
    description: "Learn how enquiry details and external services are handled on Rhino Spot Resort's website.",
    image: "machan-night", label: "Privacy Policy",
  },
} as const satisfies Record<string, SeoEntry>;

export type SeoPath = keyof typeof pageSeo;
export const seoPaths = Object.keys(pageSeo) as SeoPath[];

export function pageMeta(path: SeoPath): Metadata {
  const entry = pageSeo[path];
  const title = path === "/" ? entry.title : `${entry.title} | ${business.name}`;
  const canonical = absoluteUrl(path);
  const image = photos.find(p => p.id === entry.image)!;
  const imageUrl = absoluteUrl(`/media/${image.id}.webp`);
  return {
    title: { absolute: title },
    description: entry.description,
    alternates: { canonical },
    robots: { index: indexable, follow: indexable, ...(indexable ? { googleBot: {
      index: true, follow: true, "max-image-preview": "large" as const,
    }} : {}) },
    openGraph: {
      title, description: entry.description, type: "website", url: canonical,
      siteName: business.name, locale: "en_NP",
      images: [{ url: imageUrl, width: image.width, height: image.height, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description: entry.description, images: [{ url: imageUrl, alt: image.alt }] },
  };
}

/** Resort is the specific LodgingBusiness subtype. Use only source-verified facts. */
const resortId = absoluteUrl("/#resort");
export const lodgingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Resort",
      "@id": resortId,
      name: business.name,
      alternateName: business.fullName,
      url: absoluteUrl("/"),
      description: "Nature-focused resort in Devchuli-17, Kujauli, Nawalpur, Nepal, with accommodation, dining, machan towers and jungle safari enquiries.",
      image: ["machan-night", "property", "maps-exterior", "room-twin", "restaurant"].map(id => absoluteUrl(`/media/${id}.webp`)),
      logo: absoluteUrl("/media/logo.webp"),
      telephone: business.phones[0].replace(/\s/g, ""),
      email: business.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Devchuli-17, Kujauli",
        addressLocality: "Devchuli, Nawalpur",
        addressRegion: "Gandaki Province",
        addressCountry: "NP",
      },
      geo: { "@type": "GeoCoordinates", latitude: business.latitude, longitude: business.longitude },
      contactPoint: business.phones.map(telephone => ({
        "@type": "ContactPoint", telephone: telephone.replace(/\s/g, ""), contactType: "reservations",
      })),
      hasMap: business.maps,
      sameAs: [business.facebook, business.instagram, business.tiktok],
    },
    {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      url: absoluteUrl("/"),
      name: business.name,
      alternateName: business.fullName,
      publisher: { "@id": resortId },
      inLanguage: "en-NP",
    },
  ],
};

/** Connect each canonical page to the resort entity and its actual social image. */
export function pageSchema(path: SeoPath) {
  const entry = pageSeo[path];
  const canonical = absoluteUrl(path);
  const type = path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : path === "/gallery" ? "CollectionPage" : "WebPage";
  return {
    "@context": "https://schema.org", "@type": type, "@id": canonical + "#webpage",
    url: canonical, name: path === "/" ? entry.title : `${entry.title} | ${business.name}`,
    description: entry.description, inLanguage: "en-NP",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": resortId },
    ...(path === "/privacy-policy" ? {} : { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(`/media/${entry.image}.webp`) } }),
  };
}
