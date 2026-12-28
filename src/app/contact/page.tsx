import { PageSchema } from "@/components/page-schema";
import Image from "next/image";
import {PageHero,Button,ClosingCTA} from "@/components/ui";
import {MapLoad} from "@/components/map-load";
import {ContactForm} from "@/components/forms";
import {business} from "@/data/site";
import {pageMeta} from "@/lib/seo";
import {MapPin,Phone,Mail,MessageCircle,ArrowUpRight} from "lucide-react";
export const metadata=pageMeta("/contact");
export default function Contact(){
  return <><PageSchema path="/contact"/>
    <PageHero compact title="Contact & directions" description="Send an enquiry or find us in Devchuli-17, Kujauli, Nawalpur, Nepal."/>
    <section className="section">
      <div className="container contact-grid">
        <ContactForm/>
        <div className="contact-details">
          <h2>Resort contact details</h2>
          <div className="contact-item"><MapPin/><div><h3>Address</h3><p>{business.address}</p><a className="text-link" href={business.directions} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16}/></a></div></div>
          <div className="contact-item"><Phone/><div><h3>Phone</h3>{business.phones.map(t=><p key={t}><a href={"tel:"+t.replace(/\s/g,"")}>{t}</a></p>)}</div></div>
          <div className="contact-item"><Mail/><div><h3>Email</h3><a href={"mailto:"+business.email}>{business.email}</a></div></div>
          <div className="contact-item"><MessageCircle/><div><h3>WhatsApp</h3><a href={"https://wa.me/"+business.whatsapp} target="_blank" rel="noreferrer">Message the resort</a></div></div>
          <div className="contact-socials"><a href={business.facebook} target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={15}/></a><a href={business.instagram} target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={15}/></a><a href={business.tiktok} target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={15}/></a></div>
        </div>
      </div>
    </section>
    <section className="section soft"><div className="container contact-map-grid">
      <MapLoad/>
      <div className="contact-details"><h2>Location</h2><p className="intro">{business.address}</p><figure className="maps-photo"><Image src="/media/maps-exterior.webp" width={1200} height={1600} sizes="101px" alt="Resort restaurant exterior illuminated in blue at night"/><figcaption><a href={business.maps} target="_blank" rel="noreferrer">Resort exterior · Owner photo on Google Maps <ArrowUpRight size={14}/></a></figcaption></figure><div className="section-action"><Button href={business.directions}>Open directions in Maps</Button></div></div>
    </div></section>
    <ClosingCTA/>
  </>
}
