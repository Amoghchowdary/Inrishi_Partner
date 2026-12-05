import fs from "node:fs";
import path from "node:path";
const errors=[];
function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p);else if(/\.(?:ts|tsx|css)$/.test(e.name)){const s=fs.readFileSync(p,"utf8");for(const m of s.matchAll(/["']@\/assets\/([^"']+)["']/g)){const target=path.join("src","assets",m[1]);if(!fs.existsSync(target))errors.push(`${p}: missing ${target}`)}}}}
if(fs.existsSync("src"))walk("src");
if(errors.length){console.error(errors.map(x=>`ERROR: ${x}`).join("\n"));process.exit(1)}
console.log("V85 Partner asset-reference gate passed.");
