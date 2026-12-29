// Vérifie qu'un niveau ne se gagne pas au hasard : node outils/hasard.js niveaux.js mesures*.json
// Objectif placé là où un tir au hasard ne réussit plus que 1 fois sur 10 : quelles chances ont alors les autres joueurs ? (cibles : chances selon le nombre de saucisses restantes)
const fs=require('fs');const a=Object.assign({},...process.argv.slice(3).map(x=>JSON.parse(fs.readFileSync(x))));
const N=fs.readFileSync(process.argv[2],'utf8').split('\n').filter(l=>l.startsWith('  {"lieu"')).map(l=>JSON.parse(l.trim().replace(/,$/,'')));
const pc=(L,f)=>String(Math.round(100*L.filter(f).length/(L.length||1))).padStart(3);
for(const k in a){const r=a[k],n=N[k-1];if(!r.hasard.length)continue;
 if(n.c){console.log(k,'C s='+n.s,Object.entries(r).filter(([,L])=>L.length).map(([j,L])=>j+' '+[0,1,2,3].map(q=>pc(L,x=>!x[1]&&x[2]>=q)).join(' ')).join(' | '));continue;}
 const v=r.hasard.map(x=>x[3]===2?1e9:x[0]).sort((x,y)=>y-x),seuil=v[Math.floor(v.length*.1)];
 console.log(k,'  seuil',String(seuil).padStart(5),'médiane',String(v[v.length>>1]).padStart(5),Object.entries(r).filter(([,L])=>L.length).map(([j,L])=>j+' '+pc(L,x=>x[3]===2||x[0]>=seuil)+' '+(j==='malin'?Math.round(L.reduce((t,x)=>t+x[0],0)/L.length):'')).join(' | '));}
