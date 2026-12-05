import { useEffect,useState } from "react";
import { siteHref } from "@/lib/site-path";
import { loadPortalStore,portalStoreEventName,type PortalStore } from "@/lib/portal-store";
import heroVisual from "@/assets/v89-story-hero.webp";
import websiteVisual from "@/assets/v87-product-website.webp";
import crmVisual from "@/assets/v87-product-crm.webp";
import emsVisual from "@/assets/v87-product-ems.webp";
import aiVisual from "@/assets/v87-product-ai.webp";

const offers=[
 {name:"Business Website",problem:"Be found. Be understood. Be remembered.",detail:"A premium digital presence built around the business story.",visual:websiteVisual},
 {name:"CRM",problem:"Every lead should have a next step.",detail:"Customer context, follow-ups and sales movement in one clear flow.",visual:crmVisual},
 {name:"Employee Management",problem:"People operations should feel organised.",detail:"Attendance, leave, records and approvals without the manual clutter.",visual:emsVisual},
 {name:"AI Automation",problem:"Repetition should become intelligence.",detail:"Practical automation for support, documents and internal workflows.",visual:aiVisual},
];

export function PartnerWebsite(){
 const[store,setStore]=useState<PortalStore|null>(null),[menu,setMenu]=useState(false);
 useEffect(()=>{const sync=()=>setStore(loadPortalStore());sync();const e=portalStoreEventName();addEventListener(e,sync);return()=>removeEventListener(e,sync)},[]);
 useEffect(()=>{const items=Array.from(document.querySelectorAll<HTMLElement>(".v89p-reveal"));if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -7% 0px"});items.forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
 const c=store?.partnerWebsiteControls,registerHref=siteHref("/register"),loginHref=siteHref("/login");
 return <div className="v89p-site"><a className="skip-link" href="#main-content">Skip to main content</a>
  {c?.announcementEnabled&&c.announcementText&&<div className="v89p-announcement">{c.announcementText}</div>}
  <header className="v89p-header"><div className="v89p-nav"><a href={siteHref("/")} className="v89p-brand" aria-label="INRISHI Partner home"><span>IR</span><div><strong>INRISHI</strong><small>Partner Network</small></div></a><nav className="v89p-desktop-nav"><a href="#products">Products</a><a href="#journey">Journey</a><a href="#portal">Portal</a><a href="https://www.inrishi.in/">Main website</a></nav><div className="v89p-actions">{c?.loginVisible!==false&&<a href={loginHref} className="v89p-link-button">Partner login</a>}{c?.registrationOpen!==false&&<a href={registerHref} className="v89p-solid-button">Become a Partner</a>}</div><button className="v89p-menu" onClick={()=>setMenu(v=>!v)} aria-expanded={menu}>{menu?"Close":"Menu"}</button></div>{menu&&<nav className="v89p-mobile-nav"><a href="#products" onClick={()=>setMenu(false)}>Products</a><a href="#journey" onClick={()=>setMenu(false)}>Journey</a><a href="#portal" onClick={()=>setMenu(false)}>Portal</a><a href="https://www.inrishi.in/">Main website</a><a href={loginHref}>Partner login</a><a href={registerHref}>Become a Partner</a></nav>}</header>
  <main id="main-content" tabIndex={-1}>
   <section className="v89p-hero v89p-reveal"><img className="v89p-hero-image" src={heroVisual} alt="Abstract digital architecture representing INRISHI storytelling and technology" fetchPriority="high" decoding="async"/><div className="v89p-hero-shade"/><div className="v89p-hero-content"><h1>The Art of Storytelling.</h1><p>A good referral begins with seeing the business problem clearly. INRISHI turns that opportunity into the right digital experience.</p><div>{c?.registrationOpen!==false&&<a href={registerHref} className="v89p-solid-button">Become a Partner</a>}{c?.loginVisible!==false&&<a href={loginHref} className="v89p-link-button">Partner login</a>}</div></div></section>
   <section id="products" className="v89p-section v89p-reveal"><div className="v89p-container"><div className="v89p-intro"><h2>Listen for the problem.</h2><p>The right solution becomes obvious when the business story is understood first.</p></div><div className="v89p-products">{offers.map(x=><article key={x.name}><img src={x.visual} alt={`${x.name} visual`} loading="lazy" decoding="async"/><div><small>{x.name}</small><h3>{x.problem}</h3><p>{x.detail}</p></div></article>)}</div></div></section>
   <section id="journey" className="v89p-section v89p-reveal"><div className="v89p-container"><div className="v89p-intro"><h2>Three clear steps.</h2><p>No public commercial clutter. The operating details stay inside the Partner Portal.</p></div><div className="v89p-steps"><article><span>01</span><h3>Identify</h3><p>Recognise a genuine business need.</p></article><article><span>02</span><h3>Refer</h3><p>Share the opportunity with the right context.</p></article><article><span>03</span><h3>Track</h3><p>Follow the journey while INRISHI scopes and delivers.</p></article></div></div></section>
   <section id="portal" className="v89p-section v89p-reveal"><div className="v89p-container v89p-portal-grid"><div><h2>Your opportunities. One private place.</h2><p>Leads, customers, projects, earnings, documents and Admin communication stay organised behind secure Partner access.</p><a href={loginHref} className="v89p-link-button">Open Partner Portal</a></div><div className="v89p-portal-card"><div><span>Partner Portal</span><small>Private workspace</small></div><div className="v89p-metrics"><article><small>Active leads</small><strong>08</strong></article><article><small>Converted</small><strong>03</strong></article><article><small>Commercials</small><strong>Private</strong></article></div><p>ABC Manufacturing <span>In review</span></p><p>XYZ Retail <span>Proposal</span></p></div></div></section>
   <section className="v89p-final v89p-reveal"><div className="v89p-container"><h2>One good opportunity can begin a long business relationship.</h2>{c?.registrationOpen!==false&&<a href={registerHref} className="v89p-solid-button">Register as a Partner</a>}</div></section>
  </main>
  <footer className="v89p-footer"><div className="v89p-container"><div><strong>INRISHI</strong><p>Intelligence inside.</p></div><nav><a href="https://www.inrishi.in/">Main website</a><a href={siteHref("/privacy.html")}>Privacy</a><a href={siteHref("/terms.html")}>Terms</a><a href={siteHref("/partner-terms.html")}>Partner Terms</a></nav><small>© {new Date().getFullYear()} INRISHI.</small></div></footer>
 </div>
}
