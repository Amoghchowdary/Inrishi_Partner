import fs from "node:fs";
const errors=[];const need=(ok,msg)=>{if(!ok)errors.push(msg)};const read=p=>fs.readFileSync(p,"utf8");
const pkg=JSON.parse(read("package.json")), contract=JSON.parse(read("backend-contract.json")), html=read("index.html"), robots=read("public/robots.txt"), sitemap=read("public/sitemap.xml"), llms=read("public/llms.txt"), home=read("src/components/partner/partner-home.tsx");
need(pkg.version==="115.0.0","Partner package must be V115.");need(contract.version==="65.0.0","Partner backend contract must remain V65.");
need(html.includes("GTM-NH8FPTZF")&&!html.includes("GTM-WSCMN3T2"),"Partner GTM isolation failed.");need(html.includes("znosxuzf2f")&&html.includes("clarity.ms/tag"),"Microsoft Clarity tag missing from Partner.");
need(html.includes("INRISHI Partner Network Hyderabad")&&html.includes('application/ld+json'),"Partner metadata/schema missing.");
need(robots.includes("User-agent: OAI-SearchBot")&&robots.includes("Sitemap: https://partner.inrishi.in/sitemap.xml"),"Partner OAI Search/sitemap robots contract missing.");
for(const p of ["/login","/register","/portal"]) need(robots.includes(`Disallow: ${p}`),`Private Partner route not blocked: ${p}`);
need(sitemap.includes("https://partner.inrishi.in/")&&!sitemap.includes("/login")&&!sitemap.includes("/register")&&!sitemap.includes("/portal"),"Partner sitemap must contain only the public homepage.");
need(fs.existsSync("public/og-partner-network.webp"),"Partner OG image missing.");
need(llms.includes("website-development-company-hyderabad")&&llms.includes("Commercial terms"),"Partner machine-readable public/private boundary missing.");
need(home.includes("The Art of Storytelling.")&&home.includes("v90-product-website.webp"),"Partner visual/story continuity failed.");
if(errors.length){console.error(errors.map(e=>`ERROR: ${e}`).join("\n"));process.exit(1)}
console.log("V115 Partner search acquisition passed: tags, public/private indexing boundary, OAI Search crawlability and main-site entity linkage are locked.");
