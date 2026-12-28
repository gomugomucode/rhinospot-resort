import { PageSchema } from "@/components/page-schema";
import {BookingForm} from "@/components/forms";
import {Picture} from "@/components/ui";
import {business} from "@/data/site";
import {parseStay} from "@/lib/booking";
import {pageMeta} from "@/lib/seo";
import {Phone,MapPin,MessageCircle} from "lucide-react";
export const metadata=pageMeta("/booking");
export default async function Booking({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){const initial=parseStay(await searchParams);return <><PageSchema path="/booking"/><section className="booking-header"><div className="container"><h1>Booking enquiry</h1><p>Share your dates and guest details. The resort will confirm availability and prices.</p></div></section><section className="section booking-section"><div className="container booking-grid"><BookingForm initial={initial}/><aside className="booking-aside"><Picture id="property" className="booking-photo"/><h3>Rhino Spot Resort</h3><p><MapPin size={18}/> {business.shortAddress}, Nepal</p><p><Phone size={18}/> <a href="tel:+9779845716181">{business.phones[0]}</a></p><p><MessageCircle size={18}/> <a href={"https://wa.me/"+business.whatsapp} target="_blank" rel="noreferrer">Chat on WhatsApp</a></p><hr/><h3>Before you book</h3><p>Room type, capacity, rates and safari arrangements are subject to confirmation by resort staff. This site does not take payments or confirm reservations.</p></aside></div></section></>}
