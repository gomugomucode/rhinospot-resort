import { PageSchema } from "@/components/page-schema";
import {PageHero,Story,SectionHeading,ClosingCTA,Button,LocationOverview} from "@/components/ui";
import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("/about");
export default function About(){return <><PageSchema path="/about"/>
  <PageHero title="About Rhino Spot Resort" description="Rhino Spot Resort & The Game Farm – Kalij Farm is located in Devchuli-17, Kujauli, Nawalpur." image="property"/>
  <Story title="Our machan towers" description="The elevated thatched-roof observation towers are a familiar feature of the resort grounds. Guests can enquire about access, wildlife viewing and national park safari arrangements." image="machan-night"><Button href="/experiences">Explore the machan &amp; safari</Button></Story>
  <section className="section soft"><div className="container about-benefits"><SectionHeading title="Stay, eat and spend time together"/><div className="about-detail-list">
    <article><h3>Lodge and villa accommodation</h3><p>Ask our team about room availability, facilities and rates for your dates.</p></article>
    <article><h3>Restaurant and outdoor dining</h3><p>Visit for Nepali meals, drinks or a group meal. Contact us for the current menu.</p></article>
    <article><h3>Private gatherings</h3><p>Enquire about arrangements for family visits, celebrations and evening campfires.</p></article>
  </div></div></section>
  <LocationOverview/><ClosingCTA/>
</>}
