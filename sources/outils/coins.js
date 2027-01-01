// Cherche les recoins où la saucisse peut se glisser mais où Doudou ne peut pas la manger (écart trop étroit entre deux murs). node outils/coins.js niveaux.js 161,162
const fs=require('fs');const [,,f,liste]=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};";
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
for(const n of LISTE){NIV=NIVEAUX[n-1];taille(NIV);S=neuf();const K=Math.max(1,...S.murs.filter(m=>m.c).map(m=>places(NIV.m[m.i]).length));
 for(let k=0;k<K;k++){const V=[];const G=[];for(let x=-LX+.7;x<=LX-.7;x+=.2)for(let z=-LZ+.7;z<=LZ-.7;z+=.2)if(passe(x,z,.75))G.push([x,z]);
  for(let x=-LX+.3;x<LX;x+=.3)for(let z=-LZ+.3;z<LZ;z+=.3)if(passe(x,z,.27)&&!G.some(([a,b])=>Math.hypot(a-x,b-z)<.95&&[.2,.4,.6,.8].every(t=>passe(lerp(x,a,t),lerp(z,b,t),.02))))V.push(x.toFixed(1)+','+z.toFixed(1));
  if(V.length)console.log(n,'position',k,V.length+' points',V.slice(0,6).join('  '));glisse();}}`;
new Function('console','LISTE',src)(console,liste.split(',').map(Number));
