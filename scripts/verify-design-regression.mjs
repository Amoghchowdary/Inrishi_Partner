import fs from 'node:fs';
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};
const home=fs.readFileSync('src/components/partner/partner-home.tsx','utf8'),css=fs.readFileSync('src/styles.css','utf8'),portal=fs.readFileSync('src/components/partner/partner-portal.tsx','utf8');
for(const m of ['Bring the opportunity.','Recognise the problem first.','Simple from referral to delivery.','Your opportunities stay organised.'])need(home.includes(m),`Partner V87 marker missing: ${m}`);
for(const m of ['.v87-site-shell','.v87-product-grid','.v87-portal-preview','.v87-support-grid','.v87-glow-button'])need(css.includes(m),`Partner V87 visual system missing: ${m}`);
for(const asset of ['v87-hero.webp','v87-product-website.webp','v87-product-crm.webp','v87-product-ems.webp','v87-product-ai.webp'])need(home.includes(asset),`Partner V87 image content missing: ${asset}`);
need(css.includes('Plus Jakarta Sans')&&css.includes('Sora'),'Premium typography tokens missing.');
need(!home.includes('How it works')&&!home.includes('₹5,000 total incentive')&&!home.includes('lucide-react'),'Removed Partner public content or icon dependency returned.');
need(portal.includes('CURRENT_REFERRABLE_SERVICES'),'Partner Portal service guard missing.');
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join('\n'));process.exit(1)}
console.log('V87 Partner design gate passed: minimal navy, high-quality image tiles and private commercial positioning are locked.');
