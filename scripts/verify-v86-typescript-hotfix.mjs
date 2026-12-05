import fs from "node:fs";
const src=fs.readFileSync("src/components/partner/partner-portal.tsx","utf8");
const fail=m=>{console.error("ERROR:",m);process.exit(1)};
if(!src.includes("override state={failed:false}"))fail("Partner error boundary override state modifier missing");
if(!src.includes("override componentDidUpdate"))fail("Partner error boundary componentDidUpdate override missing");
if(!src.includes("override render()"))fail("Partner error boundary render override missing");
console.log("V86 TypeScript hotfix gate passed.");
