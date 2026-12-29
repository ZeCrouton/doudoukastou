// Mesure si un niveau récompense l'astuce : essaie environ 200 premiers tirs réguliers. node outils/astuce.js debut pas niveaux.js
// moy : points d'un tir moyen | droit : meilleur tir sans rebond avant le 1er objet cassé... | top : bons tirs (5 %) | x : top / moyen | zones : nombre de directions différentes qui donnent un bon tir | vide : tirs qui ne cassent presque rien
const fs=require('fs');const [,,deb,inc,f='niveaux.js',liste='']=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};";
const src=base+['types1.js','types2.js','types3.js','types4.js','sim.js',f].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const L=LISTE.length?LISTE:NIVEAUX.map((_,i)=>i);for(let q=DEB;q<L.length;q+=INC){const i=L[q],N=NIVEAUX[i];taille(N);NIV=N;const R=[],bris=N.o.map(()=>0);let lents=0;
 const dif=[...new Set((N.t||'n').split(''))];
 for(const ty of dif)for(let a=-20;a<=20;a++)for(const fo of dif.length>1?[.45,.75,1]:[.3,.5,.7,.85,1]){S=neuf();S.muet=true;S.choix=N.t?N.t.indexOf(ty):0;lance(a*.055,fo);let k=0;while(S.phase==='tir'&&k++<2200)pas();if(S.t-S.att>0&&k>1500)lents++;while((S.booms.length||S.serre.length||S.obj.some(o=>o.etat===1))&&k++<2600)pas();
  let c=0;S.obj.forEach((o,j)=>{if(o.etat===2){c++;bris[j]++;}});R.push({s:S.score,c,a,fo,ty,r:S.rebonds,g:S.griffe||S.oubli});}
 const s=R.map(x=>x.s).sort((x,y)=>y-x),moy=s.reduce((x,y)=>x+y)/s.length,top=s[Math.floor(s.length*.05)],b=R.filter(x=>x.s>=top),zones=new Set(b.map(x=>Math.round(x.a/3))).size,best=R.reduce((x,y)=>y.s>x.s?y:x);
 console.log(String(i+1).padStart(3),'moy',String(Math.round(moy)).padStart(5),'top',String(top).padStart(5),'x'+(top/moy).toFixed(1),'zones',zones,'vide',Math.round(100*R.filter(x=>x.c<3).length/R.length)+'%','max',best.s,best.ty+best.a+'/'+best.fo+' '+best.c+'/'+N.o.length,'jamais',N.o.map((o,j)=>[o[0],bris[j]]).filter(x=>!x[1]&&x[0]!=='ressort').map(x=>x[0]).join(','),lents?'lents '+lents:'');}`;
new Function('console','DEB','INC','LISTE',src)(console,+deb,+inc,liste?liste.split(',').map(x=>x-1):[]);
