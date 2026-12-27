"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpRight,ArrowRight,Menu,X,Phone,MapPin,Mail,Instagram,Facebook,MessageCircle} from "lucide-react";
import {business,navigation} from "@/data/site";
export function Brand(){return <Link className="brand" href="/" aria-label="Rhino Spot Resort home"><Image src="/media/logo.webp" alt="Rhino Spot Resort and Kalij Farm official logo" width={55} height={58}/><span><strong>Rhino Spot</strong><small>RESORT & KALIJ FARM</small></span></Link>}
export function Header(){const path=usePathname();const [open,setOpen]=useState(false);return <header className="site-header"><div className="header-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{navigation.filter(n=>n.href!=="/").map(n=><Link key={n.href} href={n.href} aria-current={path===n.href?"page":undefined}>{n.label}</Link>)}</nav><Link href="/booking" className="btn header-book">Book your stay <ArrowUpRight size={17}/></Link><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(n=><Link href={n.href} key={n.href} onClick={()=>setOpen(false)} aria-current={path===n.href?"page":undefined}>{n.label}<ArrowRight size={18}/></Link>)}<Link href="/booking" className="btn btn-primary" onClick={()=>setOpen(false)}>Book your stay <ArrowUpRight size={17}/></Link></nav>}</header>}
export function Footer(){return <footer className="footer"><div className="container footer-grid"><div><Brand/><p>Slow down in the natural surroundings of Nawalpur. Stay, explore, dine and celebrate with us.</p><div className="socials"><a href={business.facebook} aria-label="Facebook" target="_blank" rel="noreferrer"><Facebook size={20}/></a><a href={business.instagram} aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={20}/></a><a href={business.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok">TikTok</a></div></div><div><h3>Discover</h3><ul>{navigation.slice(1,7).map(n=><li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul></div><div><h3>Plan your visit</h3><ul><li><Link href="/gallery">Gallery</Link></li><li><Link href="/contact">Contact & directions</Link></li><li><Link href="/booking">Booking enquiry</Link></li><li><Link href="/privacy-policy">Privacy policy</Link></li></ul></div><div><h3>Get in touch</h3><p><MapPin size={16}/> {business.shortAddress}, Nepal</p>{business.phones.map(t=><a className="footer-contact" key={t} href={"tel:"+t.replace(/\s/g,"")}><Phone size={16}/> {t}</a>)}<a className="footer-contact" href={"mailto:"+business.email}><Mail size={16}/> {business.email}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Rhino Spot Resort.</span><a href="https://yarshabyte.vercel.app/" target="_blank" rel="noreferrer">Made by Yarsha Byte <ArrowUpRight size={13}/></a></div></footer>}
export function FloatingWhatsapp(){
  const path=usePathname();
  const [coveredPath,setCoveredPath]=useState<string|null>(null);
  useEffect(()=>{
    const forms=Array.from(document.querySelectorAll(".quick-booking, .form-wrap"));
    if(!forms.length||!("IntersectionObserver" in window))return;
    const visible=new Map<Element,boolean>();
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>visible.set(entry.target,entry.isIntersecting));
      setCoveredPath(Array.from(visible.values()).some(Boolean)?path:null);
    },{rootMargin:"0px 0px 72px 0px"});
    forms.forEach(form=>observer.observe(form));
    return ()=>observer.disconnect();
  },[path]);
  // Do not cover any inline enquiry form or its preview while it is in view.
  if(coveredPath===path)return null;
  return <a className="floating-whatsapp" href={"https://wa.me/"+business.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat with Rhino Spot Resort on WhatsApp"><MessageCircle size={23}/><span>WhatsApp</span></a>
}
