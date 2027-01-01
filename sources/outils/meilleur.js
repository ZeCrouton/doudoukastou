// Le joueur qui réfléchit à sa partie entière (ouvrir d'abord, casser ensuite), utile pour les niveaux en plusieurs temps à partir du 161.
// À chaque saucisse il essaie environ 150 tirs, garde les 4 meilleures situations en préférant les tirs qui marchent encore visés un peu à côté, puis il rejoue son plan 24 fois avec une main qui tremble.
// node outils/meilleur.js niveaux.js 161,162 [sortie.json]    max : meilleure partie trouvée | plan : ce que donne ce plan rejoué
const fs=require('fs');const [,,f,liste,sortie]=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};"+/function seeded[\s\S]*?\n}/.exec(fs.readFileSync('base/outils.js','utf8'))[0];
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
const copie=(A)=>({...double(A),boules:A.boules.map(b=>({...b}))}),out={};
const tir=(A,ty,an,fo)=>{S=copie(A);let c=S.lot.indexOf(ty);if(c<0)c=S.lot.findIndex(x=>x);if(!S.reste||c<0)return S;S.choix=c;lance(an,Math.min(1,Math.max(.05,fo)));let i=0;while(S.phase==='tir'&&i++<2200)pas();while(encore()&&i++<2600)pas();glisse();S.phase='vise';Object.assign(S.d,{x:PANIER.x,z:PANIER.z,vx:0,vz:0,derape:0});return S;};
for(const n of LISTE){NIV=NIVEAUX[n-1];taille(NIV);S=neuf();S.muet=true;const Z0=S,R=seeded(n),g=()=>(R()+R()+R()+R()-2)*1.73;let F=[{S,h:[]}],gagne=0,max=-1e9;const val=(S)=>(NIV.c?-restants()*3000+S.reste*500:0)+S.score+S.percees*400;
 for(let k=0;k<NIV.s&&!gagne;k++){let G=[];for(const e of F){if(!e.S.reste){G.push({...e,v:val(S=e.S)});continue;}const T=[...new Set(e.S.lot.filter(x=>x))];
   for(const ty of T)for(let a=-20;a<=20;a++)for(const fo of T.length>1?[.6,1]:[.35,.6,.8,1]){const an=a*.058+.007*k,Q=tir(e.S,ty,an,fo);max=Math.max(max,Q.score);G.push({S:Q,p:e.S,h:[...e.h,[ty,an,fo]],v:val(Q),r:restants()});}}
  G.sort((x,y)=>y.v-x.v);G=G.slice(0,22);for(const q of G)if(q.p){let t=q.v;for(const [i,j] of [[.013,.02],[-.013,-.02],[.02,-.02],[-.02,.02]]){const L=q.h[q.h.length-1];t+=val(tir(q.p,L[0],L[1]+i,L[2]+j));}q.v=t/5;}
  G.sort((x,y)=>y.v-x.v);F=[];const vus=new Set();for(const q of G){const c=q.S.obj.map(o=>o.etat===2?1:0).join('')+q.S.percees;if(vus.has(c))continue;vus.add(c);F.push(q);if(F.length>=4)break;}if(NIV.c&&F[0].r===0)gagne=k+1;}
 const b=F[0],P=[];for(let i=0;i<24;i++){let A=Z0;for(const [ty,an,fo] of b.h){A=tir(A,ty,an+g()*.012,fo+g()*.02);S=A;if(!restants())break;}while(NIV.c&&(S=A,restants())&&A.reste){const [ty,an,fo]=b.h[Math.floor(R()*b.h.length)];A=tir(A,ty,an+g()*.03,fo+g()*.05);}S=A;P.push([A.score+A.reste*500,restants(),A.reste]);}
 const q=P.map(x=>x[0]).sort((x,y)=>y-x);out[n]={max,plan:P};
 console.log(n,NIV.c?(gagne?'gagné en '+gagne+'/'+NIV.s:'PAS GAGNÉ')+', plan rejoué : '+P.filter(x=>!x[1]).length+'/24':'max '+max+', plan '+q[4]+' '+q[12]+' '+q[19],b.h.map(x=>x[0]+x[1].toFixed(2)+'/'+x[2]).join('  '));if(SORTIE)SORTIE(out);}`;
new Function('console','LISTE','SORTIE',src)(console,liste.split(',').map(Number),sortie&&((o)=>fs.writeFileSync(sortie,JSON.stringify(o))));
