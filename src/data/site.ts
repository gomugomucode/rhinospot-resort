export const business = {
  name: "Rhino Spot Resort",
  fullName: "Rhino Spot Resort & The Game Farm – Kalij Farm",
  address: "Devchuli-17, Kujauli, Nawalpur, Gandaki Province, Nepal",
  shortAddress: "Devchuli-17, Kujauli, Nawalpur",
  phones: ["+977 9845716181", "+977 9825408000"],
  whatsapp: "9779845716181",
  email: "rhinospotnkalij@gmail.com",
  latitude: 27.6660902,
  longitude: 84.2305278,
  facebook: "https://www.facebook.com/RhinoSpotResort/",
  instagram: "https://www.instagram.com/rhino_spot_resort_n_kalij_farm/",
  tiktok: "https://www.tiktok.com/@rhinospotresort",
  maps: "https://www.google.com/maps/search/?api=1&query=27.6660902%2C84.2305278",
  directions: "https://www.google.com/maps/dir/?api=1&destination=27.6660902%2C84.2305278",
  rating: { score:4.7, reviews:25, checked:"2026-12-27" },
};
export const navigation = [
  {href:"/",label:"Home"},{href:"/about",label:"About"},{href:"/stay",label:"Stay"},
  {href:"/experiences",label:"Experiences"},{href:"/dining",label:"Dining"},
  {href:"/events",label:"Events"},{href:"/packages",label:"Packages"},{href:"/gallery",label:"Gallery"},{href:"/contact",label:"Contact"}
] as const;
export const photos = [
  {id:"hero",category:"Resort",title:"The signature machan towers",alt:"Four elevated thatched-roof observation towers at Rhino Spot Resort",width:720,height:540},
  {id:"property",category:"Resort",title:"A view of our property",alt:"Resort entrance area, observation towers and brick cottages",width:1600,height:1067},
  {id:"machan-night",category:"Machan",title:"Machan towers at dusk",alt:"Thatched observation towers beside a lit garden path at dusk",width:1280,height:1600},
  {id:"rhino",category:"Wildlife",title:"One-horned rhinoceros",alt:"A one-horned rhinoceros grazing in green vegetation",width:1200,height:1600},
  {id:"rhino-river",category:"Wildlife",title:"By the water",alt:"Rhinoceros in the water near a grassy riverbank",width:1200,height:1600},
  {id:"room",category:"Accommodation",title:"Guest accommodation",alt:"Guest room with teal walls, a bed and folded towels",width:1600,height:1200},
  {id:"room-twin",category:"Accommodation",title:"Guest room interiors",alt:"Guest room with two beds, teal walls and folded white towels",width:1600,height:1200},
  {id:"restaurant",category:"Dining",title:"Restaurant dining",alt:"A plated meal inside the resort restaurant decorated with colorful flags",width:1200,height:1600},
  {id:"local-meal",category:"Dining",title:"Local meals",alt:"Several Nepali meal platters with rice and accompaniments",width:1200,height:1600},
  {id:"noodles",category:"Dining",title:"Freshly served dishes",alt:"Plate of noodles with a side of sauce",width:1200,height:1600},
  {id:"celebration",category:"Events",title:"Festival celebrations",alt:"A group celebrating in the decorated resort restaurant",width:1200,height:1600},
] as const;
export type Photo = typeof photos[number];
export type PhotoId=Photo["id"];
export function photo(id:PhotoId):Photo { return photos.find(p=>p.id===id)!; }
export const reels = [
  {title:"From the machan",description:"A wildlife sighting shared by the resort from its observation tower.",url:"https://www.facebook.com/reel/1629845048093385/",photo:"hero" as PhotoId},
  {title:"National park safari",description:"A glimpse of the wildlife and landscape on safari.",url:"https://www.facebook.com/reel/2187358701714457/",photo:"rhino" as PhotoId},
  {title:"Campfire evenings",description:"A look at an evening gathering at the resort.",url:"https://www.facebook.com/reel/2684362521992692/",photo:"machan-night" as PhotoId},
  {title:"Outdoor at Rhino Spot",description:"A short look at the resort's outdoor space.",url:"https://www.facebook.com/reel/1880294806432938/",photo:"property" as PhotoId},
];
export const pillars = [
  {title:"Stay",description:"Take time to unwind in our lodge and villa accommodation.",href:"/stay",image:"room-twin" as PhotoId},
  {title:"Explore",description:"Discover the landscape, machan towers and national park safari.",href:"/experiences",image:"rhino" as PhotoId},
  {title:"Dine",description:"Share local flavors in our restaurant and outdoor dining areas.",href:"/dining",image:"local-meal" as PhotoId},
  {title:"Celebrate",description:"Bring friends and family together for special occasions.",href:"/events",image:"celebration" as PhotoId},
];
