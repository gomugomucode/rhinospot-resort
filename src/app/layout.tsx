import type {Metadata} from "next";
import localFont from "next/font/local";
import "./globals.css";
import {Header,FloatingWhatsapp} from "@/components/layout";
import {Footer} from "@/components/footer";
import {business} from "@/data/site";
import {indexable,siteUrl,lodgingSchema,pageSeo} from "@/lib/seo";
const manrope = localFont({
  src: [
    { path: "../../node_modules/@fontsource/manrope/files/manrope-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/manrope/files/manrope-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/manrope/files/manrope-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/manrope/files/manrope-latin-700-normal.woff2", weight: "700", style: "normal" },
  ], variable: "--font-manrope", display: "swap", adjustFontFallback: "Arial",
});
export const metadata:Metadata={title:business.name,description:pageSeo["/"].description,metadataBase:siteUrl(),...(!indexable?{robots:{index:false,follow:false}}:{}),applicationName:business.name};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en-NP" className={manrope.variable}><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><FloatingWhatsapp/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(lodgingSchema).replace(/</g,"\\u003c")}}/></body></html>}
