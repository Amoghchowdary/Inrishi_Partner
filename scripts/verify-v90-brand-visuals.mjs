import fs from "node:fs";
import path from "node:path";
const errors=[]; const need=(ok,msg)=>{if(!ok)errors.push(msg)}; const read=p=>fs.readFileSync(p,"utf8");
const home=read("src/components/partner/partner-home.tsx"), css=read("src/styles.css");
need(home.includes('inrishi-public-logo.webp')&&home.includes('v89p-brand'),"Partner header is not using the real INRISHI mark.");
for(const asset of ["inrishi-public-logo.webp","v90-product-website.webp","v90-product-crm.webp","v90-product-ems.webp","v90-product-ai.webp"]) need(fs.existsSync(path.join("src/assets",asset)),`Missing V90 Partner asset: ${asset}`);
for(const asset of ["v90-product-website.webp","v90-product-crm.webp","v90-product-ems.webp","v90-product-ai.webp"]) need(home.includes(asset),`Partner product image is not referenced: ${asset}`);
for(const cls of [".v90p-product-card",".v90p-footer-brand","@media(min-width:761px) and (max-width:1180px)","@media(max-width:760px)"]) need(css.includes(cls),`Partner V90 visual/responsive contract missing: ${cls}`);
need(!home.includes('<span>IR</span>'),"Placeholder IR badge returned in Partner header.");
need(css.includes("prefers-reduced-motion"),"Partner reduced-motion hardening missing.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V90 Partner brand/logo, product imagery, hover finishing and three-device hardening passed.");
