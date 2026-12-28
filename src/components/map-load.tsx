"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
export function MapLoad(){
  const [loaded,setLoaded]=useState(false);
  return <div className="map-panel">{loaded?<iframe title="Google Maps — Rhino Spot Resort" src="https://maps.google.com/maps?q=27.6660902,84.2305278&z=15&output=embed" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>:<div className="map-placeholder"><MapPin size={40}/><h3>Find Rhino Spot Resort</h3><p>Devchuli-17, Kujauli, Nawalpur</p><button className="btn btn-primary" onClick={()=>setLoaded(true)}>Load Google Maps</button><small>Loading the map connects to Google Maps.</small></div>}</div>;
}
