// Une nouvelle mécanique doit payer : compare, au premier tir, les tirs qui s'en servent et les autres. node outils/meca.js niveaux.js 161,162
// Pour chaque mécanique : part des tirs, points moyens et meilleurs, puis combien de fois chaque objet y passe (en %). « sans » : meilleur tir qui ne s'en sert pas
const fs=require('fs');const [,,f,liste]=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};";
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
for(const n of LISTE){const N=NIVEAUX[n-1];NIV=N;taille(N);const R=[];
 const T=[...new Set((N.t||'n').split(''))];
 for(const ty of T)for(let a=-26;a<=26;a++)for(const fo of T.length>1?[.5,.8,1]:[.4,.6,.8,1]){S=neuf();S.muet=true;S.choix=N.t.indexOf(ty);lance(a*.045,fo);let k=0;while(S.phase==='tir'&&k++<2200)pas();const lent=k>1500;while(encore()&&k++<2600)pas();
  const g=[];if(S.percees)g.push('perce');if(S.lustres)g.push('lustre'+S.lustres);if(S.boules.some(b=>b.e))g.push('boule');if(S.sautes.length)g.push('saut'+S.sautes.length);if(S.canons&&S.canons.length)g.push('canon');if(S.sauts.some(q=>q[1][0]==='trou'))g.push('trou');if(S.tenu>2)g.push('laine');
  R.push({g:g.join('+')||'sans',s:S.score,b:S.obj.map(o=>o.etat===2),t:ty+(a*.045).toFixed(2)+'/'+fo,lent,perdu:S.oubli||S.phase==='tir',vide:!S.obj.some(o=>o.etat===2)});}
 console.log('--',n,'s'+N.s,N.t,'l'+(N.l||0),'perdus',R.filter(r=>r.perdu).length,'lents',R.filter(r=>r.lent).length);
 const G={};for(const r of R)(G[r.g]||=[]).push(r);
 for(const g of Object.keys(G).sort()){const L=G[g].sort((x,y)=>y.s-x.s);console.log('  '+g.padEnd(14),String(Math.round(100*L.length/R.length)).padStart(3)+'%','moy',String(Math.round(L.reduce((x,y)=>x+y.s,0)/L.length)).padStart(5),'top',L.slice(0,3).map(r=>r.s+' '+r.t+' ('+r.b.filter(x=>x).length+')').join('  '),g==='sans'?'':'| '+N.o.map((o,j)=>[o[0].slice(0,6)+'@'+o[1]+','+o[2],Math.round(100*L.filter(r=>r.b[j]).length/L.length)]).filter(x=>x[1]).map(x=>x[0]+' '+x[1]).join('; '));}}`;
new Function('console','LISTE',src)(console,liste.split(',').map(Number));
