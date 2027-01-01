// Vérifie que Doudou peut atteindre chaque objet (à pied ou par un terrier) : node outils/acces.js [niveaux.js]
// Une pièce fermée sans porte ni terrier rend un objet impossible à casser. N'affiche que les problèmes.
const fs=require('fs');const f=process.argv[2]||'niveaux.js';
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};";
new Function('process','console',base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
let mal=0;NIVEAUX.forEach((N,i)=>{NIV=N;taille(N);S=neuf();S.murs=S.murs.filter(m=>!m.f&&!m.c);const P=.1,R=+(process.env.R||.65),nx=Math.floor(2*(LX-R)/P)+1,nz=Math.floor(2*(LZ-R)/P)+1,X=k=>R-LX+k*P,Z=k=>R-LZ+k*P,vu=new Uint8Array(nx*nz),F=[];
 const va=(x,z)=>{const a=clamp(Math.round((x-X(0))/P),0,nx-1),b=clamp(Math.round((z-Z(0))/P),0,nz-1),k=b*nx+a;if(!vu[k]&&passe(X(a),Z(b),R)){vu[k]=1;F.push(k);}};
 va(PANIER.x,PANIER.z);const J=N.z.filter(p=>p[0]==='saut');const T=N.z.filter(p=>p[0]==='trou');
 for(let t=0;t<F.length;t++){const a=F[t]%nx,b=Math.floor(F[t]/nx);for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1]])if(a+p>=0&&a+p<nx&&b+q>=0&&b+q<nz)va(X(a+p),Z(b+q));for(const p of T)if(Math.hypot(X(a)-p[1],Z(b)-p[2])<.9){const q=T.find(u=>u!==p&&u[3]===p[3]);for(let u=-3;u<=3;u++)for(let w=-3;w<=3;w++)va(q[1]+u*P,q[2]+w*P);}for(const p of J)if(!p.vu&&Math.hypot(X(a)-p[1],Z(b)-p[2])<.9){p.vu=1;for(let h=0;h<TAU;h+=.1)for(let l=2;l<11;l+=.3)va(clamp(p[1]+Math.cos(h)*l,-LX+R,LX-R),clamp(p[2]+Math.sin(h)*l,-LZ+R,LZ-R));}}
 const L=S.obj.filter(o=>!o.T.ressort&&!o.T.tourne&&!F.some(k=>touche(o,X(k%nx),Z(Math.floor(k/nx)),R+.12)));if(L.length){mal++;console.log(i+1,L.map(o=>o.type+' '+o.x+','+o.z).join(' | '));}});console.log(mal?mal+' niveau(x) à revoir':'Tous les objets sont accessibles');`)(process,console);
