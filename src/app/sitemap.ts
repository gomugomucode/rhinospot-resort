import type { MetadataRoute } from "next";
import {navigation} from "@/data/site";
import {indexable,siteUrl} from "@/lib/seo";
export default function sitemap():MetadataRoute.Sitemap {const base=siteUrl();return indexable&&base?[...navigation.map(n=>n.href),"/booking","/privacy-policy"].map(path=>({url:new URL(path,base).href})):[];}
