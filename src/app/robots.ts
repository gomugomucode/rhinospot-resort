import type { MetadataRoute } from "next";
import {indexable,siteUrl} from "@/lib/seo";
export default function robots():MetadataRoute.Robots {const base=siteUrl();return indexable&&base?{rules:{userAgent:"*",allow:"/"},sitemap:new URL("/sitemap.xml",base).href}:{rules:{userAgent:"*",disallow:"/"}};}
