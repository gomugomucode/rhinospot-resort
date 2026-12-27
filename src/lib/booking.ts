import { z } from "zod";
export function localDate(d=new Date()):string {
  return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Kathmandu",year:"numeric",month:"2-digit",day:"2-digit"}).format(d);
}
export function isDate(value:string):boolean {
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const d=new Date(value+"T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10)===value;
}
const dateField=z.string().refine(isDate,"Choose a valid date");
const phoneField=z.string().trim().regex(/^\+?[\d\s()-]{7,24}$/,"Enter a valid phone number with country code").refine(v=>v.replace(/\D/g,"").length>=7 && v.replace(/\D/g,"").length<=15,"Enter 7–15 phone digits");
const guests=(min:number)=>z.number().int().min(min).max(100);
export const staySchema=z.object({
  checkIn:dateField,
  checkOut:dateField,
  adults:guests(1),
  children:guests(0),
}).superRefine((v,ctx)=>{
  if(isDate(v.checkIn)&&v.checkIn<localDate())ctx.addIssue({code:"custom",path:["checkIn"],message:"Check-in cannot be in the past"});
  if(isDate(v.checkOut)&&isDate(v.checkIn)&&v.checkOut<=v.checkIn)ctx.addIssue({code:"custom",path:["checkOut"],message:"Check-out must be after check-in"});
});
export const bookingSchema=staySchema.safeExtend({
  name:z.string().trim().min(2,"Enter your name").max(80),
  phone:phoneField,
  email:z.union([z.literal(""),z.email("Enter a valid email")]),
  accommodation:z.enum(["Any available accommodation","Lodge","Villa"]),
  safari:z.enum(["Yes","No","Please tell me more"]),
  requests:z.string().trim().max(500),
});
export const eventSchema=z.object({
  name:z.string().trim().min(2,"Enter your name").max(80),
  phone:phoneField,
  event:z.enum(["Private party","Family gathering","Anniversary","Birthday enquiry","Group outing","Other"]),
  date:dateField.refine(v=>v>=localDate(),"Choose today or a future date"),
  guests:guests(1),
  requests:z.string().trim().max(500),
});
export const contactTopics=["General enquiry","Accommodation & booking","Safari & experiences","Dining & events","Other"] as const;
export const contactSchema=z.object({
  name:z.string().trim().min(2,"Enter your name").max(80,"Use 80 characters or fewer"),
  phone:z.string().trim().pipe(z.union([z.literal(""),phoneField])),
  email:z.string().trim().max(254).pipe(z.union([z.literal(""),z.email("Enter a valid email")])),
  topic:z.enum(contactTopics),
  message:z.string().trim().min(3,"Enter your message").max(500,"Use 500 characters or fewer"),
});
export type ContactEnquiry=z.infer<typeof contactSchema>;
export function contactMessage(v:ContactEnquiry):string {
  return ["Hello Rhino Spot Resort! I have an enquiry.","Name: "+v.name,"Topic: "+v.topic,v.phone?"Phone: "+v.phone:null,v.email?"Email: "+v.email:null,"Message:",v.message,"Thank you!"].filter(Boolean).join("\n");
}
export type Booking=z.infer<typeof bookingSchema>;
export type Stay=z.infer<typeof staySchema>;
export type EventEnquiry=z.infer<typeof eventSchema>;
export function whatsappUrl(message:string):string {return "https://wa.me/9779845716181?text="+encodeURIComponent(message);}
export function stayMessage(v:Stay):string {
  return ["Hello Rhino Spot Resort! I would like to enquire about a stay.","Check-in: "+v.checkIn,"Check-out: "+v.checkOut,"Adults: "+v.adults,"Children: "+v.children,"Please confirm availability and rates. Thank you!"].join("\n");
}
export function bookingMessage(v:Booking):string {
  return ["Hello Rhino Spot Resort! I would like to enquire about a stay.","Name: "+v.name,"Phone: "+v.phone,v.email?"Email: "+v.email:null,"Check-in: "+v.checkIn,"Check-out: "+v.checkOut,"Adults: "+v.adults,"Children: "+v.children,"Accommodation: "+v.accommodation,"Safari: "+v.safari,v.requests?"Requests: "+v.requests:null,"Please confirm availability and rates. Thank you!"].filter(Boolean).join("\n");
}
export function eventMessage(v:EventEnquiry):string {
  return ["Hello Rhino Spot Resort! I'd like to enquire about an event.","Name: "+v.name,"Phone: "+v.phone,"Event: "+v.event,"Date: "+v.date,"Guests: "+v.guests,v.requests?"Requests: "+v.requests:null,"Please confirm availability and arrangements."].filter(Boolean).join("\n");
}
export function parseStay(params:Record<string,string|string[]|undefined>):Partial<Stay> {
  const single=(key:string)=>typeof params[key]==="string"?params[key]:undefined;
  const adults=Number(single("adults")),children=Number(single("children"));
  const result=staySchema.safeParse({checkIn:single("checkIn"),checkOut:single("checkOut"),adults,children});
  return result.success?result.data:{};
}
