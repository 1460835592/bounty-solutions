// First to pass: balanced brackets checker (Node 22, stdin -> stdout)
let d='';process.stdin.on('data',c=>d+=c).on('end',()=>{
  const lines=d.split('\n');
  if(lines.length&&lines[lines.length-1]==='')lines.pop();
  const close={')':'(',']':'[','}':'{'};
  const out=lines.map(l=>{const st=[];for(const ch of l){
    if('([{'.includes(ch))st.push(ch);
    else if(close[ch]){if(st.pop()!==close[ch])return 'false';}
  }return st.length?'false':'true';});
  process.stdout.write(out.join('\n')+'\n');
});
