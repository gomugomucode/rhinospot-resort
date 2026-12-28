import Link from "next/link";
import {ArrowRight,ArrowUpRight,MapPin,Star} from "lucide-react";
import {Picture,Button,SectionHeading,Story,ClosingCTA,LocationOverview,ReelCards} from "@/components/ui";
import {QuickBooking} from "@/components/forms";
import {business,pillars} from "@/data/site";
import {pageMeta} from "@/lib/seo";
export const metadata=pageMeta("/");
export default function Home(){return <>
  <section className="home-hero">
    <div className="hero-main">
      <div className="hero-content">
        <p className="eyebrow"><MapPin size={17}/> Devchuli-17, Kujauli, Nawalpur</p>
        <h1>Rhino Spot <span>Resort</span></h1>
        <p className="hero-kicker">A nature stay with machan towers and Kalij Farm.</p>
        <p>Stay in Nawalpur, enjoy Nepali meals and ask our team about jungle safaris, wildlife and family gatherings.</p>
        <div className="button-row"><Button href="/booking" variant="light">Enquire about a stay</Button><Link className="hero-text-link" href="/experiences">Explore the resort <ArrowRight size={18}/></Link></div>
        <a className="hero-rating" href={business.maps} target="_blank" rel="noreferrer"><Star size={18} fill="currentColor"/> <strong>{business.rating.score}/5</strong><span>{business.rating.reviews} Google reviews</span><ArrowUpRight size={14}/></a>
      </div>
      <div className="hero-visual">
        <Picture id="hero" priority className="hero-photo" sizes="(max-width: 900px) 100vw, 57vw"/>
        <div className="hero-caption">Our machan observation towers</div>
      </div>
    </div>
  </section>
  <section className="booking-strip" aria-labelledby="quick-booking-title">
    <div className="container"><div className="quick-booking-heading"><h2 id="quick-booking-title">Plan your stay</h2><p>Choose your dates to start a booking enquiry.</p></div><QuickBooking/></div>
  </section>
  <section className="section intro-section"><div className="container intro-grid">
    <div><h2>Welcome to Rhino Spot Resort &amp; Kalij Farm</h2></div>
    <div><p className="intro">We are in Kujauli, Ward 17 of Devchuli, Nawalpur. Our resort brings lodge and villa accommodation, restaurant dining and raised machan towers together in one place. Visit with family or friends, or contact us to arrange your stay.</p><Link className="text-link" href="/about">About the resort <ArrowRight size={18}/></Link></div>
  </div></section>
  <section className="section pillars"><div className="container">
    <SectionHeading title="At the resort"/>
    <div className="pillars-grid">{pillars.map(p=><Link href={p.href} key={p.title} className="pillar"><Picture id={p.image} sizes="(max-width: 480px) 90vw, (max-width: 1000px) 50vw, 25vw"/><div><h3>{p.title}</h3><p>{p.description}</p><span>{p.action} <ArrowRight size={17}/></span></div></Link>)}</div>
  </div></section>
  <section className="signature"><div className="container signature-grid">
    <div className="signature-collage"><Picture id="machan-night" className="signature-large"/><Picture id="property" className="signature-small"/></div>
    <div><h2>From the machan towers</h2><p>Our raised, thatched-roof towers overlook the surrounding landscape. Spend time outdoors, watch for wildlife and ask the resort team about safari arrangements. Sightings depend on nature.</p><Button href="/experiences" variant="light">Machan &amp; safari experiences</Button></div>
  </div></section>
  <Story title="Lodge and villa stays" description="Take a look at our guest rooms, then ask us which accommodation is available for your group and dates." image="room-twin"><Button href="/stay">View accommodation</Button></Story>
  <section className="section soft"><div className="container"><SectionHeading title="Videos from Rhino Spot Resort" description="Watch the original videos on our Facebook page."/><ReelCards/><div className="section-action"><Button href="/gallery">View all photos &amp; videos</Button></div></div></section>
  <LocationOverview/><ClosingCTA/>
</>}
