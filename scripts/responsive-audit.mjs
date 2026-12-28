import assert from "node:assert/strict";
import {spawn} from "node:child_process";
import {mkdir} from "node:fs/promises";
import {chromium} from "playwright";

const routes=["/","/about","/stay","/experiences","/dining","/events","/packages","/gallery","/contact","/booking"];
const viewports=[{width:320,height:740},{width:390,height:844},{width:768,height:1024},{width:1024,height:768},{width:1440,height:960}];
const origin=process.env.AUDIT_BASE_URL||"http://127.0.0.1:3100";
const output="test-results/responsive";
await mkdir(output,{recursive:true});
const server=process.env.AUDIT_BASE_URL?null:spawn(process.execPath,["node_modules/next/dist/bin/next","start","--hostname","127.0.0.1","--port","3100"],{stdio:"inherit"});
let browser;
const failures=[];
async function waitForServer(){
  for(let i=0;i<40;i++){
    try{if((await fetch(origin)).ok)return;}catch{}
    await new Promise(r=>setTimeout(r,500));
  }
  throw Error("Site did not respond");
}
function fail(label,error){failures.push(label+": "+error.message);console.error("FAIL",label,error.message);}
function fileName(path,width){return (path==="/"?"home":path.slice(1))+"-"+width;}
async function measure(page){
  return page.evaluate(()=>{
    const w=document.documentElement.clientWidth;
    const visible=e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=="hidden";};
    const outside=[...document.querySelectorAll("main h1,main h2,main h3,main .btn,main input,main select,main textarea,main .gallery-filters button,.header-inner,.brand,.footer-contact")].filter(visible).filter(e=>{const r=e.getBoundingClientRect();return r.left< -1||r.right>w+1||e.scrollWidth>e.clientWidth+3;}).map(e=>({tag:e.tagName,text:(e.textContent||e.getAttribute("aria-label")||"").trim().slice(0,60),left:Math.round(e.getBoundingClientRect().left),right:Math.round(e.getBoundingClientRect().right),scroll:e.scrollWidth,width:e.clientWidth}));
    return {viewport:w,scroll:document.documentElement.scrollWidth,outside};
  });
}
async function assertNoOverflow(page){
  const data=await measure(page);
  assert.ok(data.scroll<=data.viewport+1,JSON.stringify(data));
  assert.deepEqual(data.outside,[],JSON.stringify(data));
}
async function loadAllImages(page){
  const broken=await page.evaluate(async()=>{
    // Force lazy images to load for a complete-page smoke test without relying on scroll timing.
    const images=[...document.images].filter(i=>i.getClientRects().length&&i.getBoundingClientRect().width>0);
    images.forEach(i=>{i.loading="eager";});
    await Promise.all(images.map(i=>Promise.race([i.decode().catch(()=>{}),new Promise(r=>setTimeout(r,15000))])));
    return images.filter(i=>!i.complete||!i.naturalWidth).map(i=>i.alt||i.src);
  });
  assert.deepEqual(broken,[],"Unloaded images: "+broken.join(", "));
}
async function auditRoute(page,path,viewport){
  const response=await page.goto(origin+path,{waitUntil:"load",timeout:30000});
  assert.equal(response?.status(),200);
  await page.evaluate(()=>document.fonts.ready);
  if(process.env.AUDIT_PRODUCTION==="1"){
    assert.ok(!response.headers()["x-robots-tag"]?.includes("noindex"), "Unexpected noindex header");
    assert.ok(!(await page.locator("meta[name=robots]").getAttribute("content"))?.includes("noindex"),"Unexpected robots noindex");
    // Compare normalized absolute URLs: the root with and without a trailing slash is equivalent.
    const canonical=await page.locator("link[rel=canonical]").getAttribute("href");
    assert.ok(canonical,"Missing canonical URL");
    assert.equal(new URL(canonical).href,new URL(path,origin).href);
    assert.ok((await page.locator("meta[name=description]").getAttribute("content")).length > 40);
    assert.match(await page.title(),/Rhino Spot Resort/i);
    const schemas=await page.locator('script[type="application/ld+json"]').evaluateAll(nodes=>nodes.map(n=>JSON.parse(n.textContent)));
    assert.ok(schemas.some(s=>s.url===new URL(path,origin).href&&s.about?.["@id"]?.endsWith("#resort")),"Missing per-page SEO schema");
  }
  assert.equal(await page.locator("main h1").count(),1);
  await loadAllImages(page);
  await assertNoOverflow(page);
  const menu=page.getByRole("button",{name:"Open menu"});
  if(viewport.width<=1100){
    assert.ok(await menu.isVisible(),"Tablet/mobile menu is not visible");
    await menu.click();
    const nav=page.getByRole("navigation",{name:"Mobile navigation"});
    assert.ok(await nav.isVisible());
    assert.equal(await nav.getByRole("link").count(),10);
    await assertNoOverflow(page);
    await page.getByRole("button",{name:"Close menu"}).click();
  }else{
    assert.ok(!await menu.isVisible(),"Mobile menu is visible on desktop");
    const nav=page.getByRole("navigation",{name:"Main navigation"});
    assert.ok(await nav.isVisible());
    assert.equal(await nav.getByRole("link").count(),8);
    assert.ok(await page.locator(".header-book").isVisible());
    const gap=await page.evaluate(()=>document.querySelector(".header-book").getBoundingClientRect().left-document.querySelector(".desktop-nav").getBoundingClientRect().right);
    assert.ok(gap>=0,"Desktop booking button overlaps navigation");
  }
  // Verify every form's basic touch targets and prevent mobile Safari's focus zoom.
  const fields=await page.locator("main form input,main form select,main form textarea").evaluateAll(items=>items.map(e=>({height:e.getBoundingClientRect().height,font:parseFloat(getComputedStyle(e).fontSize),width:e.getBoundingClientRect().width})));
  for(const field of fields){
    assert.ok(field.height>=44&&field.width>0,JSON.stringify(field));
    if(viewport.width<=760)assert.ok(field.font>=16,"Small mobile input font: "+field.font);
  }
  if(path==="/"){
    const order=await page.evaluate(()=>{const h=document.querySelector(".home-hero").getBoundingClientRect(),f=document.querySelector(".quick-booking").getBoundingClientRect(),w=document.querySelector(".intro-section").getBoundingClientRect();return h.bottom<=f.top&&f.bottom<=w.top});
    assert.ok(order,"Booking form overlaps hero or welcome");
  }
  if([390,768,1440].includes(viewport.width))await page.screenshot({path:output+"/"+fileName(path,viewport.width)+".png",animations:"disabled"});
  if(path==="/"&&[390,1440].includes(viewport.width))await page.screenshot({path:output+"/home-full-"+viewport.width+".png",fullPage:true,animations:"disabled"});
  if(path==="/"&&viewport.width===390){
    const form=page.locator(".quick-booking");
    await form.getByRole("button",{name:"Enquire on WhatsApp"}).click();
    await form.locator(".field-error").first().waitFor();
    assert.equal(await form.locator(".field-error").count(),2);
    await form.locator("[name=checkIn]").fill("2099-04-10");
    await form.locator("[name=checkOut]").fill("2099-04-10");
    await form.getByRole("button",{name:"Enquire on WhatsApp"}).click();
    await form.getByText("Check-out must be after check-in").waitFor();
    await form.locator("[name=checkOut]").fill("2099-04-12");
    await form.locator("[name=adults]").selectOption("3");
    await form.locator("[name=children]").selectOption("1");
    await page.route("https://wa.me/**",route=>route.fulfill({status:200,contentType:"text/plain",body:"WhatsApp redirect intercepted."}));
    const [request]=await Promise.all([page.waitForRequest("https://wa.me/**"),form.getByRole("button",{name:"Enquire on WhatsApp"}).click()]);
    const url=new URL(request.url());
    assert.equal(url.pathname,"/9779845716181");
    assert.equal(url.searchParams.get("text"),"Hello Rhino Spot Resort! I would like to enquire about a stay.\nCheck-in: 2099-04-10\nCheck-out: 2099-04-12\nAdults: 3\nChildren: 1\nPlease confirm availability and rates. Thank you!");
  }
  if(path==="/events"&&viewport.width===390){
    const form=page.getByRole("form",{name:"Plan a celebration."});
    await form.getByRole("button",{name:"Review event enquiry"}).click();
    await form.locator(".field-error").first().waitFor();
    assert.equal(await form.locator(".field-error").count(),3);
    await form.locator("[name=name]").fill("Event Test");
    await form.locator("[name=phone]").fill("+977 9800000000");
    await form.locator("[name=event]").selectOption("Family gathering");
    await form.locator("[name=date]").fill("2099-05-12");
    await form.locator("[name=guests]").fill("12");
    await form.locator("[name=requests]").fill("Outdoor seating");
    await form.getByRole("button",{name:"Review event enquiry"}).click();
    const link=page.getByRole("link",{name:"Open WhatsApp",exact:true});
    await link.waitFor();
    const url=new URL(await link.getAttribute("href"));
    assert.equal(url.pathname,"/9779845716181");
    assert.equal(url.searchParams.get("text"),"Hello Rhino Spot Resort! I'd like to enquire about an event.\nName: Event Test\nPhone: +977 9800000000\nEvent: Family gathering\nDate: 2099-05-12\nGuests: 12\nRequests: Outdoor seating\nPlease confirm availability and arrangements.");
  }
  if(path==="/gallery"){
    await page.locator(".gallery-tile").first().click();
    await page.locator("dialog[open]").waitFor();
    const box=await page.locator("dialog[open]").boundingBox();
    assert.ok(box&&box.width<=viewport.width&&box.height<=viewport.height,"Gallery lightbox exceeds viewport");
    await page.getByRole("button",{name:"Next photo"}).click();
    await page.getByRole("button",{name:"Close photo"}).click();
    await page.getByRole("button",{name:"Videos",exact:true}).click();
    assert.equal(await page.locator(".reel-card").count(),4);
    await assertNoOverflow(page);
  }
  if(path==="/booking"){
    const form=page.locator(".booking-grid form");
    await form.getByRole("button",{name:"Review enquiry"}).click();
    await form.locator(".field-error").first().waitFor();
    assert.ok(await form.locator(".field-error").count()>=4);
    const future=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
    const checkIn=future(10),checkOut=future(12);
    for(const [key,value] of Object.entries({name:"Responsive Test",phone:"+977 9800000000",checkIn,checkOut,adults:"3",children:"1"})){
      await form.locator('[name="'+key+'"]').fill(value);
    }
    await form.locator("[name=accommodation]").selectOption("Villa");
    await form.locator("[name=safari]").selectOption("Yes");
    await form.getByRole("button",{name:"Review enquiry"}).click();
    const link=page.getByRole("link",{name:"Open WhatsApp",exact:true});
    await link.waitFor();
    const url=new URL(await link.getAttribute("href"));
    assert.equal(url.pathname,"/9779845716181");
    const message=url.searchParams.get("text");
    for(const value of ["Name: Responsive Test","Check-in: "+checkIn,"Check-out: "+checkOut,"Adults: 3","Children: 1","Accommodation: Villa","Safari: Yes"])assert.ok(message.includes(value),message);
  }
  if(path==="/contact"){
    const form=page.getByRole("form",{name:"Send us a message."});
    await form.scrollIntoViewIfNeeded();
    await page.waitForFunction(()=>!document.querySelector(".floating-whatsapp"));
    if(viewport.width===390||viewport.width===768)await page.screenshot({path:output+"/contact-form-"+viewport.width+".png",animations:"disabled"});
    await form.getByRole("button",{name:"Send on WhatsApp"}).click();
    await form.locator(".field-error").first().waitFor();
    assert.equal(await form.locator(".field-error").count(),2);
    await form.locator("[name=name]").fill("Responsive Test");
    await form.locator("[name=phone]").fill("+977 9800000000");
    await form.locator("[name=email]").fill("test@example.com");
    await form.locator("[name=topic]").selectOption("Safari & experiences");
    await form.locator("[name=message]").fill("Could you share your safari rates?");
    // Intercept the new navigation before it reaches the external service; no message is sent.
    await page.route("https://wa.me/**",route=>route.fulfill({status:200,contentType:"text/plain",body:"WhatsApp redirect intercepted by automated test."}));
    const [request]=await Promise.all([page.waitForRequest("https://wa.me/**"),form.getByRole("button",{name:"Send on WhatsApp"}).click()]);
    const url=new URL(request.url());
    assert.equal(url.pathname,"/9779845716181");
    assert.equal(url.searchParams.get("text"),"Hello Rhino Spot Resort! I have an enquiry.\nName: Responsive Test\nTopic: Safari & experiences\nPhone: +977 9800000000\nEmail: test@example.com\nMessage:\nCould you share your safari rates?\nThank you!");
  }
}
try{
  await waitForServer();
  if(process.env.AUDIT_PRODUCTION==="1"){
    const robots=await (await fetch(origin+"/robots.txt")).text();
    assert.match(robots,/Allow: \/\r?\n/);
    assert.ok(robots.includes(origin+"/sitemap.xml"));
    const sitemap=await (await fetch(origin+"/sitemap.xml")).text();
    for(const path of [...routes,"/privacy-policy"])assert.ok(sitemap.includes("<loc>"+new URL(path,origin).href+"</loc>"),"Missing sitemap path "+path);
    assert.equal((sitemap.match(/<loc>/g)||[]).length,11);
    console.log("Production robots.txt and sitemap valid (11 URLs)");
  }
  browser=await chromium.launch();
  for(const viewport of viewports){
    const context=await browser.newContext({viewport,deviceScaleFactor:1,hasTouch:viewport.width<=1100,isMobile:viewport.width<=1100});
    for(const path of routes){
      const page=await context.newPage();
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      const label=path+" at "+viewport.width+"x"+viewport.height;
      try{
        await auditRoute(page,path,viewport);
        assert.deepEqual(errors,[],"Uncaught browser errors");
        console.log("PASS",label);
      }catch(error){
        fail(label,error);
        await page.screenshot({path:output+"/FAIL-"+fileName(path,viewport.width)+".png"}).catch(()=>{});
      }finally{await page.close();}
    }
    await context.close();
  }
  console.log("Responsive results:",viewports.length*routes.length-failures.length,"/",viewports.length*routes.length,"passed");
  assert.equal(failures.length,0,failures.join("\n"));
}finally{
  await browser?.close();
  server?.kill();
}
