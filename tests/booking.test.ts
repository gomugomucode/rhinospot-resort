import test from "node:test";
import assert from "node:assert/strict";
import {bookingSchema,staySchema,eventSchema,contactSchema,contactMessage,stayMessage,parseStay,whatsappUrl,bookingMessage,isDate} from "../src/lib/booking.ts";
const valid={name:"Test Guest",phone:"+977 9800000000",email:"",checkIn:"2099-04-10",checkOut:"2099-04-12",adults:2,children:0,accommodation:"Lodge" as const,safari:"Yes" as const,requests:"Window view & quiet room"};
test("valid booking data",()=>assert.equal(bookingSchema.safeParse(valid).success,true));
test("reject impossible, past and reversed dates",()=>{assert.equal(isDate("2026-02-30"),false);for(const v of [{checkIn:"2020-01-01"},{checkOut:valid.checkIn},{checkOut:"2099-04-09"}])assert.equal(bookingSchema.safeParse({...valid,...v}).success,false)});
test("reject zero adults, invalid phone and malicious enum",()=>{for(const v of [{adults:0},{phone:"abc123"},{accommodation:"invented"}])assert.equal(bookingSchema.safeParse({...valid,...v}).success,false)});
test("prefill only valid dates and guest values",()=>{assert.deepEqual(parseStay({checkIn:valid.checkIn,checkOut:valid.checkOut,adults:"2",children:"0"}),{checkIn:valid.checkIn,checkOut:valid.checkOut,adults:2,children:0});assert.deepEqual(parseStay({checkIn:"invalid"}),{})});
test("WhatsApp destination and URL encoding",()=>{const u=new URL(whatsappUrl(bookingMessage(valid)));assert.equal(u.hostname,"wa.me");assert.equal(u.pathname,"/9779845716181");assert.match(u.searchParams.get("text")||"",/Window view & quiet room/)});
test("events reject invalid date and guest count",()=>assert.equal(eventSchema.safeParse({name:"Test Guest",phone:"9800000000",event:"Private party",date:"2020-01-01",guests:0,requests:""}).success,false));

test("homepage enquiry includes every selected value and opens the correct WhatsApp number",()=>{
  const stay=staySchema.parse({checkIn:"2099-04-10",checkOut:"2099-04-12",adults:3,children:2});
  const url=new URL(whatsappUrl(stayMessage(stay)));
  assert.equal(url.origin,"https://wa.me");
  assert.equal(url.pathname,"/9779845716181");
  assert.equal(url.searchParams.get("text"),"Hello Rhino Spot Resort! I would like to enquire about a stay.\nCheck-in: 2099-04-10\nCheck-out: 2099-04-12\nAdults: 3\nChildren: 2\nPlease confirm availability and rates. Thank you!");
});
test("homepage enquiry rejects missing, reversed and same-day dates and invalid guests",()=>{
  const stay={checkIn:"2099-04-10",checkOut:"2099-04-12",adults:2,children:0};
  for(const invalid of [{checkIn:""},{checkOut:""},{checkOut:stay.checkIn},{checkOut:"2099-04-09"},{adults:0},{children:-1}])
    assert.equal(staySchema.safeParse({...stay,...invalid}).success,false);
});

const contact={name:"Test Guest",phone:"+977 9800000000",email:"guest@example.com",topic:"Accommodation & booking",message:"A room for 2 adults, please. नमस्ते!"};
test("contact enquiry validates optional and required fields",()=>{
  assert.equal(contactSchema.safeParse(contact).success,true);
  assert.equal(contactSchema.safeParse({...contact,phone:"",email:""}).success,true);
  for (const change of [{name:" "},{message:" "},{message:"a".repeat(501)},{email:"wrong"},{phone:"abc"},{topic:"invented"}])
    assert.equal(contactSchema.safeParse({...contact,...change}).success,false);
});
test("contact enquiry template preserves message and correctly encodes WhatsApp recipient",()=>{
  const url=new URL(whatsappUrl(contactMessage(contactSchema.parse(contact))));
  assert.equal(url.origin,"https://wa.me");
  assert.equal(url.pathname,"/9779845716181");
  assert.equal(url.searchParams.get("text"),"Hello Rhino Spot Resort! I have an enquiry.\nName: Test Guest\nTopic: Accommodation & booking\nPhone: +977 9800000000\nEmail: guest@example.com\nMessage:\nA room for 2 adults, please. नमस्ते!\nThank you!");
  const withoutOptional=contactMessage(contactSchema.parse({...contact,phone:"",email:""}));
  assert.doesNotMatch(withoutOptional,/Phone:|Email:/);
});
