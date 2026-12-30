// Jusqu'où peut-on aller ? Cherche une très bonne partie complète : à chaque saucisse on essaie environ 200 tirs et on garde les 5 meilleures situations. node outils/meilleur.js niveaux.js 161,162
const fs=require('fs');const [,,f,liste]=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};";
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
const copie=(A)=>({...double(A),boules:A.boules.map(b=>({...b}))});
for(const n of LISTE){NIV=NIVEAUX[n-1];taille(NIV);S=neuf();S.muet=true;let F=[{S,h:[]}],best=null,gagne=0;const val=(S)=>(NIV.c?-restants()*3000:0)+S.score+S.percees*400;
 for(let k=0;k<NIV.s&&!gagne;k++){const G=[];for(const e of F){if(!e.S.reste){G.push({...e,v:-1e9});continue;}const T=[...new Set(e.S.lot.filter(x=>x))];
   for(const ty of T)for(let a=-20;a<=20;a++)for(const fo of T.length>1?[.6,1]:[.35,.6,.8,1]){S=copie(e.S);S.choix=S.lot.indexOf(ty);const an=a*.058+(k?.007*k:0);lance(an,fo);let i=0;while(S.phase==='tir'&&i++<2200)pas();while(encore()&&i++<2600)pas();glisse();S.phase='vise';Object.assign(S.d,{x:PANIER.x,z:PANIER.z,vx:0,vz:0,derape:0});G.push({S,h:[...e.h,ty+an.toFixed(2)+'/'+fo+'='+S.score],v:val(S),r:restants()});}}
  G.sort((x,y)=>y.v-x.v);F=[];const vus=new Set();for(const g of G){const c=g.S.obj.map(o=>o.etat===2?1:0).join('')+g.S.percees;if(vus.has(c))continue;vus.add(c);F.push(g);if(F.length>=5)break;}if(NIV.c&&F[0].r===0)gagne=k+1;}
 const b=F[0];console.log(n,NIV.c?(gagne?'gagné en '+gagne+'/'+NIV.s:'PAS GAGNÉ, reste '+b.r):'max '+b.S.score+' ('+b.S.obj.filter(o=>o.etat===2&&!o.T.malus).length+'/'+b.S.obj.filter(compte).length+' cassés, '+b.S.obj.filter(o=>o.etat===2&&o.T.malus).length+' vases)',b.h.join('  '));}`;
new Function('console','LISTE',src)(console,liste.split(',').map(Number));
