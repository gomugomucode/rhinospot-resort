import {PageHero,ClosingCTA} from "@/components/ui";
import {Gallery} from "@/components/gallery";
import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("/gallery");
export default function GalleryPage(){return <><PageHero eyebrow="LIFE AT RHINO SPOT" title="Moments from our retreat." description="Discover the real resort and its surroundings through photographs and original video posts." image="hero"/><section className="section"><div className="container"><Gallery/></div></section><ClosingCTA/></>}
