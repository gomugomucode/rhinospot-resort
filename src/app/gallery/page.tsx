import {PageHero,ClosingCTA} from "@/components/ui";
import {Gallery} from "@/components/gallery";
import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("Photo & video gallery","See real photographs and original videos from Rhino Spot Resort, its machan towers, rooms, dining and wildlife experiences.","/gallery");
export default function GalleryPage(){return <><PageHero eyebrow="LIFE AT RHINO SPOT" title="Moments from our retreat." description="Discover the real resort and its surroundings through photographs and original video posts." image="hero"/><section className="section"><div className="container"><Gallery/></div></section><ClosingCTA/></>}
