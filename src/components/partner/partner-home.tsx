import { useEffect,useState } from "react";
import { siteHref } from "@/lib/site-path";
import { loadPortalStore,portalStoreEventName,type PortalStore } from "@/lib/portal-store";
import inrishiLogo from "@/assets/inrishi-public-logo.webp";
import heroVisual from "@/assets/v86-hero.webp";
import websiteVisual from "@/assets/v86-product-website.webp";
import crmVisual from "@/assets/v86-product-crm.webp";
import emsVisual from "@/assets/v86-product-ems.webp";
import aiVisual from "@/assets/v86-product-ai.webp";
import approvalControl from "@/assets/partner-approval-control.webp";
import adminChatVisual from "@/assets/partner-admin-chat.webp";
import approvalEmailVisual from "@/assets/partner-approval-email.webp";

const offers=[
  {name:"Business Website",problem:"Customers cannot find or trust us online.",detail:"A professional website, domain, hosting, SEO setup and Google Business Profile management.",visual:websiteVisual},
  {name:"CRM",problem:"We lose leads, calls and follow-ups.",detail:"Leads, customer records, calls, messages, follow-ups and a clear sales workflow.",visual:crmVisual},
  {name:"Employee Management",problem:"Attendance, leave and employee records are still manual.",detail:"Attendance, employee records, leave, approvals, documents and reports in one place.",visual:emsVisual},
  {name:"AI Automation",problem:"Our team repeats the same work every day.",detail:"Customer support, document generation, internal workflows and AI business assistants.",visual:aiVisual},
];

export function PartnerWebsite(){
  const[store,setStore]=useState<PortalStore|null>(null),[menu,setMenu]=useState(false);
  useEffect(()=>{const sync=()=>setStore(loadPortalStore());sync();const e=portalStoreEventName();addEventListener(e,sync);return()=>removeEventListener(e,sync)},[]);
  useEffect(()=>{const items=Array.from(document.querySelectorAll<HTMLElement>(".v86-reveal"));if(!("IntersectionObserver" in window)){items.forEach(x=>x.classList.add("is-visible"));return}const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){(entry.target as HTMLElement).classList.add("is-visible");observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:"0px 0px -8% 0px"});items.forEach(x=>observer.observe(x));return()=>observer.disconnect()},[]);
  const c=store?.partnerWebsiteControls;
  const registerHref=siteHref("/register"),loginHref=siteHref("/login");
  return <div className="v86-site-shell v86-partner-site"><a className="skip-link" href="#main-content">Skip to main content</a>
    {c?.announcementEnabled&&c.announcementText&&<div className="v86-announcement">{c.announcementText}</div>}
    <header className="v86-header"><div className="v86-nav-wrap"><a href={siteHref("/")} className="v86-brand"><img src={inrishiLogo} alt="INRISHI" decoding="async"/></a><nav className="v86-desktop-nav"><a href="#products">Products</a><a href="#journey">Partner journey</a><a href="#portal">Partner Portal</a><a href="#support">Support</a></nav><div className="v86-partner-actions">{c?.loginVisible!==false&&<a href={loginHref} className="v86-quiet-button">Partner login</a>}{c?.registrationOpen!==false&&<a href={registerHref} className="v86-glow-button">Become a Partner</a>}</div><button className="v86-menu-button" aria-label="Toggle navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"Close":"Menu"}</button></div>{menu&&<nav className="v86-mobile-nav"><a href="#products" onClick={()=>setMenu(false)}>Products</a><a href="#journey" onClick={()=>setMenu(false)}>Partner journey</a><a href="#portal" onClick={()=>setMenu(false)}>Partner Portal</a><a href="#support" onClick={()=>setMenu(false)}>Support</a><a href={registerHref}>Register</a><a href={loginHref}>Login</a></nav>}</header>

    <main id="main-content" tabIndex={-1}>
      <section className="v86-hero v86-reveal"><div className="v86-container v86-hero-grid"><div className="v86-hero-copy"><p className="v86-eyebrow">INRISHI PARTNER NETWORK</p><h1>Bring the opportunity.<br/>We build the solution.</h1><p className="v86-lead">Recognise a real business need, submit it privately, and track the opportunity while INRISHI handles scope, pricing and delivery.</p><div className="v86-actions">{c?.registrationOpen!==false&&<a href={registerHref} className="v86-glow-button">Become a Partner</a>}<a href="#products" className="v86-quiet-button">See the products</a></div></div><div className="v86-hero-media"><img src={heroVisual} alt="INRISHI partner business technology environment" fetchPriority="high" decoding="async"/></div></div></section>

      <section id="products" className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">01 / WHAT TO REFER</p><h2>Recognise the problem first.</h2></div><p>The product is easier to understand when the business pain is clear.</p></div><div className="v86-product-grid">{offers.map(x=><article key={x.name} className="v86-product-card"><div className="v86-product-image"><img src={x.visual} alt={`${x.name} visualisation`} loading="lazy" decoding="async"/></div><div className="v86-product-copy"><div><small>WHEN A BUSINESS SAYS</small><h3>“{x.problem}”</h3><p>{x.detail}</p></div><strong>{x.name}</strong></div></article>)}</div></div></section>

      <section id="journey" className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">02 / PARTNER JOURNEY</p><h2>Simple from referral to delivery.</h2></div><p>Commercial terms stay private inside the authenticated Partner Portal.</p></div><div className="v86-transform"><div><span>01</span><h3>Identify</h3><p>Recognise a genuine business requirement.</p></div><div><span>02</span><h3>Refer</h3><p>Submit the opportunity with the right context.</p></div><div><span>03</span><h3>Track</h3><p>Follow status privately while INRISHI handles the solution.</p></div></div></div></section>

      <section id="portal" className="v86-section v86-reveal"><div className="v86-container v86-experience-grid"><div className="v86-experience-copy"><p className="v86-eyebrow">03 / PRIVATE PORTAL</p><h2>Your opportunities stay organised.</h2><p>Leads, customer status, project progress, private commercial information, documents and Admin communication stay together in the Partner Portal.</p><a href={loginHref} className="v86-quiet-button">Open Partner Portal</a></div><div className="v86-portal-preview"><div className="v86-portal-top"><span>Partner Portal</span><small>Private workspace</small></div><div className="v86-portal-metrics"><article><small>Active leads</small><strong>08</strong></article><article><small>Converted</small><strong>03</strong></article><article><small>Commercial terms</small><strong>Private</strong></article></div><div className="v86-portal-record"><div><strong>ABC Manufacturing</strong><small>CRM + automation requirement</small></div><span>In review</span></div><div className="v86-portal-record"><div><strong>XYZ Retail</strong><small>Business website requirement</small></div><span>Proposal</span></div></div></div></section>

      <section id="support" className="v86-section v86-reveal"><div className="v86-container"><div className="v86-section-intro"><div><p className="v86-eyebrow">04 / SUPPORT</p><h2>Clear support at every important step.</h2></div><p>Instead of long instructions, the portal shows the real operating moments a Partner needs.</p></div><div className="v86-support-grid"><article><img src={approvalControl} alt="INRISHI pricing and delivery approval screen" loading="lazy" decoding="async"/><div><h3>Admin-confirmed commitments</h3><p>INRISHI confirms scope, pricing and delivery before the customer receives a commitment.</p></div></article><article><img src={adminChatVisual} alt="Partner and INRISHI Admin secure chat interface" loading="lazy" decoding="async"/><div><h3>Direct Admin communication</h3><p>Questions, files and context stay inside one secure Partner conversation.</p></div></article><article><img src={approvalEmailVisual} alt="Partner approval email and onboarding documents" loading="lazy" decoding="async"/><div><h3>Onboarding documents together</h3><p>Approved Partners receive credentials and the required Partner documents in one onboarding flow.</p></div></article></div></div></section>

      <section className="v86-final v86-reveal"><div className="v86-container v86-final-inner"><div><p className="v86-eyebrow">START WITH ONE GOOD OPPORTUNITY</p><h2>Know a business that can work better with software?</h2></div>{c?.registrationOpen!==false&&<a href={registerHref} className="v86-glow-button">Register as a Partner</a>}</div></section>
    </main>

    <footer className="v86-footer"><div className="v86-container v86-footer-inner"><div><img src={inrishiLogo} alt="INRISHI"/><p>Partner Network · Intelligence inside.</p></div><nav><a href={siteHref("/privacy.html")}>Privacy</a><a href={siteHref("/terms.html")}>Terms</a><a href={siteHref("/partner-terms.html")}>Partner Terms</a></nav><small>© {new Date().getFullYear()} INRISHI. All rights reserved.</small></div></footer>
  </div>
}
