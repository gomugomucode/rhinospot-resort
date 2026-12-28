"use client";
import {useEffect,useState} from "react";
import {Brand} from "./brand";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {ArrowUpRight,ArrowRight,Menu,X,MessageCircle} from "lucide-react";
import {business,navigation} from "@/data/site";
export function Header(){const path=usePathname();const [open,setOpen]=useState(false);return <header className="site-header"><div className="header-inner"><Brand/><nav className="desktop-nav" aria-label="Main navigation">{navigation.filter(n=>n.href!=="/").map(n=><Link prefetch={false} key={n.href} href={n.href} aria-current={path===n.href?"page":undefined}>{n.label}</Link>)}</nav><Link prefetch={false} href="/booking" className="btn header-book">Enquire now <ArrowUpRight size={17}/></Link><button className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)} aria-label={open?"Close menu":"Open menu"}>{open?<X/>:<Menu/>}</button></div>{open&&<nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(n=><Link prefetch={false} href={n.href} key={n.href} onClick={()=>setOpen(false)} aria-current={path===n.href?"page":undefined}>{n.label}<ArrowRight size={18}/></Link>)}<Link prefetch={false} href="/booking" className="btn btn-primary" onClick={()=>setOpen(false)}>Enquire now <ArrowUpRight size={17}/></Link></nav>}</header>}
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
