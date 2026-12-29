// First to pass: CSV column count (Node 22, stdin -> stdout, one count per line)
const fs=require('fs');
const d=fs.readFileSync(0,'utf8');
const lines=d.split('\n');
if(lines.length&&lines[lines.length-1]==='')lines.pop();
const out=lines.map(l=>{
  if(l==='')return '0';
  let cols=1,inQ=false;
  for(let i=0;i<l.length;i++){
    const c=l[i];
    if(inQ){
      if(c==='"'){if(l[i+1]==='"')i++;else inQ=false;}
    }else if(c==='"'&&(i===0||l[i-1]===','))inQ=true;
    else if(c===',')cols++;
  }
  return String(cols);
});
process.stdout.write(out.join('\n')+(out.length?'\n':''));
