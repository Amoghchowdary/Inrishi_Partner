import fs from 'node:fs';
const e=[];const need=(ok,msg)=>{if(!ok)e.push(msg)};
const home=fs.readFileSync('src/components/partner/partner-home.tsx','utf8'),css=fs.readFileSync('src/styles.css','utf8'),portal=fs.readFileSync('src/components/partner/partner-portal.tsx','utf8');
for(const m of ['Bring the opportunity.','Recognise the problem first.','Simple from referral to delivery.','Your opportunities stay organised.'])need(home.includes(m),`Partner V85 marker missing: ${m}`);
for(const m of ['.v85-site-shell','.v85-product-grid','.v85-portal-preview','.v85-support-grid','.v85-glow-button'])need(css.includes(m),`Partner V85 visual system missing: ${m}`);
for(const asset of ['v85-hero.webp','v85-product-website.webp','v85-product-crm.webp','v85-product-ems.webp','v85-product-ai.webp'])need(home.includes(asset),`Partner V85 image content missing: ${asset}`);
need(css.includes('Plus Jakarta Sans')&&css.includes('Sora'),'Premium typography tokens missing.');
need(!home.includes('How it works')&&!home.includes('₹5,000 total incentive')&&!home.includes('lucide-react'),'Removed Partner public content or icon dependency returned.');
need(portal.includes('CURRENT_REFERRABLE_SERVICES'),'Partner Portal service guard missing.');
if(e.length){console.error(e.map(x=>`ERROR: ${x}`).join('\n'));process.exit(1)}
console.log('V85 Partner design gate passed: minimal navy, high-quality image tiles and private commercial positioning are locked.');
