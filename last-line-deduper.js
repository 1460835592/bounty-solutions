// Last-Line Deduper: keep last occurrence, order by last occurrence (Node 22)
const fs=require('fs');
const d=fs.readFileSync(0,'utf8');
const lines=d.split('\n');
if(lines.length&&lines[lines.length-1]==='')lines.pop();
const last=new Map();
lines.forEach((l,i)=>last.set(l,i));
const out=[...last.entries()].sort((a,b)=>a[1]-b[1]).map(e=>e[0]);
process.stdout.write(out.join('\n')+(out.length?'\n':''));
