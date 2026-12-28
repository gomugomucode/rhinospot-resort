import { PageSchema } from "@/components/page-schema";
import {PageHero,ClosingCTA} from "@/components/ui";
import {Gallery} from "@/components/gallery";
import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("/gallery");
export default function GalleryPage(){return <><PageSchema path="/gallery"/><PageHero compact title="Photos & videos" description="The resort grounds, guest rooms, food, wildlife and original videos from Rhino Spot Resort."/><section className="section"><div className="container"><Gallery/></div></section><ClosingCTA/></>}
