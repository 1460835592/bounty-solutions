// Byte Golf: swap every adjacent pair on each line (Node 22, stdin -> stdout)
let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{
  const lines=d.split('\n');
  if(lines.length&&lines[lines.length-1]==='')lines.pop();
  const out=lines.map(l=>{const a=[...l];let s='';for(let i=0;i<a.length;i+=2)s+=(a[i+1]||'')+a[i];return s});
  process.stdout.write(out.join('\n')+'\n');
});
