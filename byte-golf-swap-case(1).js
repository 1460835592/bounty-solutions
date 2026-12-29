// Byte Golf: swap case of every ASCII letter (Node 22, stdin -> stdout)
const fs=require('fs');
process.stdout.write(fs.readFileSync(0,'utf8').replace(/[a-z]/gi,c=>String.fromCharCode(c.charCodeAt(0)^32)));
