import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=p=>fs.readFileSync(p,"utf8");
const home=read("src/components/partner/partner-home.tsx"),portal=read("src/components/partner/partner-portal.tsx"),css=read("src/styles.css"),root=read("src/routes/__root.tsx");
need(home.includes("Bring the opportunity.")&&home.includes("We build the solution."),"V86 Partner hero is missing.");
for(const asset of ["v86-hero.webp","v86-product-website.webp","v86-product-crm.webp","v86-product-ems.webp","v86-product-ai.webp","v86-background-pattern.webp"])need(fs.existsSync(`src/assets/${asset}`),`Missing Partner V86 asset: ${asset}`);
need(home.includes("v86-product-grid")&&home.includes("v86-portal-preview")&&home.includes("v86-support-grid"),"V86 Partner image-led sections are incomplete.");
need(!home.includes("lucide-react")&&!home.includes("images.unsplash.com"),"V86 Partner public site must not use icon-library visuals or human stock photography.");
need(!root.includes("CosmicEnvironment")&&!fs.existsSync("src/components/cosmic-environment.tsx"),"Partner galaxy/cosmic runtime must be removed.");
need(css.includes("--v86-navy")&&css.includes("v86-background-pattern.webp")&&css.includes(".v86-glow-button"),"Partner V86 navy visual system is missing.");
need(!home.includes("₹5,000")&&!home.includes("% configured incentive")&&!home.includes('name:"ERP"'),"Partner public site exposes removed commercial/ERP content.");
need(home.includes("Commercial terms stay private")||home.includes("Commercial terms"),"Private commercial positioning is missing.");
need(portal.includes('CURRENT_REFERRABLE_SERVICES'),"Partner Portal referrable-service guard is missing.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V86 PARTNER storytelling gate passed: minimal navy, no-human image-led public experience and private commercial positioning are locked.");
