import type {Metadata} from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./globals.css";
import {Header,Footer,FloatingWhatsapp} from "@/components/layout";
import {business} from "@/data/site";
import {indexable,siteUrl,lodgingSchema} from "@/lib/seo";
export const metadata:Metadata={title:{default:"Rhino Spot Resort | Stay Close to the Wild",template:"%s | Rhino Spot Resort"},description:"A nature-focused resort in Devchuli, Nawalpur, Nepal. Stay, explore the national park, dine and celebrate.",metadataBase:siteUrl(),robots:{index:indexable&&!!siteUrl(),follow:indexable&&!!siteUrl()},applicationName:business.name};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a><Header/><main id="main">{children}</main><Footer/><FloatingWhatsapp/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(lodgingSchema).replace(/</g,"\\u003c")}}/></body></html>}
