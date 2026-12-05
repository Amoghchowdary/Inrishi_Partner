import fs from "node:fs";
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};
const portal=fs.readFileSync("src/components/partner/partner-portal.tsx","utf8");
const service=fs.readFileSync("src/services/partner-portal.ts","utf8");
const store=fs.readFileSync("src/lib/portal-store.ts","utf8");
const styles=fs.readFileSync("src/styles.css","utf8");
need(portal.includes("normalizePartnerSnapshot"),"Partner snapshot normalizer missing.");
need(portal.includes("PartnerSectionBoundary"),"Partner per-section error boundary missing.");
need(portal.includes("normalizePortalStore"),"Partner store normalizer missing.");
need(portal.includes("PARTNER_TAB_COPY"),"Partner navigation context missing.");
need(service.includes("timeoutMs:45000"),"Partner portal production timeout guard missing.");
need(store.includes("export function normalizePortalStore"),"Partner store normalizer export missing.");
need(styles.includes("V85 portal production refinish")&&styles.includes("v85-section-heading"),"V85 Partner refinish styles missing.");
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join("\n"));process.exit(1)}
console.log("V85 Partner portal production gate passed.");
