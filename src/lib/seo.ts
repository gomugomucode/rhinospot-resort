import type {Metadata} from "next";
import {business} from "../data/site";
export const indexable=process.env.SITE_INDEXABLE==="1" && Boolean(process.env.SITE_URL);
export function siteUrl():URL|undefined {
  if(!process.env.SITE_URL) return undefined;
  try { const u=new URL(process.env.SITE_URL); return u.protocol==="https:"?new URL(u.origin):undefined; }catch{return undefined;}
}
export function pageMeta(title:string,description:string,path:string):Metadata {
  const base=siteUrl();
  return {title,description, ...(base?{alternates:{canonical:new URL(path,base).href}}:{}), robots:{index:indexable&&!!base,follow:indexable&&!!base},
    openGraph:{title:title+" | "+business.name,description,type:"website",...(base?{url:new URL(path,base).href,images:[new URL("/media/hero.webp",base).href]}:{})}};
}
export const lodgingSchema={"@context":"https://schema.org","@type":"LodgingBusiness",name:business.name,description:"Resort, accommodation, dining and jungle safari in Nawalpur, Nepal.",telephone:business.phones[0],email:business.email,address:{"@type":"PostalAddress",addressLocality:"Devchuli",addressRegion:"Gandaki Province",streetAddress:"Devchuli-17, Kujauli, Nawalpur",addressCountry:"NP"},geo:{"@type":"GeoCoordinates",latitude:business.latitude,longitude:business.longitude},sameAs:[business.facebook,business.instagram,business.tiktok],hasMap:business.maps};
