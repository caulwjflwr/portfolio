// Writes the projects, scores, side projects, jobs and certs into index.html as plain HTML,
// so search engines can read them without JavaScript. Run after editing that data:  node tools/bake.js
const fs=require('fs'),f=require('path').join(__dirname,'..','index.html');
let s=fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const a=s.indexOf('const $=s=>document'),b=s.indexOf('/* ---------- flow ---------- */');
if(a<0||b<0)throw Error('data block not found');
const out={},document={querySelector:q=>out[q]??={innerHTML:''}};
new Function('document',s.slice(a,b))(document);
for(const[q,{innerHTML}]of Object.entries(out)){
  const id=q.slice(1),tag=s.match(new RegExp(`<(\\w+)[^>]*\\bid="${id}"[^>]*>`));
  if(!tag)throw Error('no element '+q);
  const start=tag.index+tag[0].length,M='<!--/'+id+'-->';
  const old=s.indexOf(M,start),end=old<0?start:old+M.length;
  s=s.slice(0,start)+innerHTML+M+s.slice(end);
}
fs.writeFileSync(f,s);console.log('baked',Object.keys(out).join(' '));
