// Affiche les chances d'avoir 1, 2 et 3 étoiles : node outils/bilan.js niveaux.js outils/mesures.json
const fs=require('fs');const f=process.argv[2]||'niveaux.js';const a=Object.assign({},...process.argv.slice(3).map(x=>JSON.parse(fs.readFileSync(x))));
const N=fs.readFileSync(f,'utf8').split('\n').filter(l=>l.startsWith('  {"lieu"')).map(l=>JSON.parse(l.trim().replace(/,$/,'')));
const et=(n,[sc,r,res,t])=>n.c?(r?0:n.e.filter(e=>1+res>=e).length):Math.max(n.e.filter(e=>sc>=e).length,t===2?3:t);
const pc=(L,k)=>Math.round(100*L.filter(x=>x>=k).length/L.length);
N.forEach((n,i)=>{const r=a[i+1];if(!r)return;const E=Object.fromEntries(Object.entries(r).map(([k,L])=>[k,L.map(x=>et(n,x))]));const m=k=>[1,2,3].map(s=>String(pc(E[k],s)).padStart(3)).join(' ');
console.log(String(i+1).padStart(2),n.c?'C':' ','novice',m('novice'),'| habitué',m('habitue'),'| expert',m('expert'),r.as&&r.as.length?'| as '+m('as'):'');});
