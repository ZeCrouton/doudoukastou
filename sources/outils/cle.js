// Cherche les « clés » d'un niveau : les premiers tirs qui rapportent beaucoup même en visant un peu à côté.
//   node outils/cle.js niveaux.js 101,102           affiche la meilleure clé, à comparer à un tir au hasard
//   node outils/cle.js niveaux.js 101 affine 60     déplace un peu objets et canons (60 secondes au plus) pour que la clé paie plus que le hasard, puis réécrit le niveau
// clé : points moyens du tir malin visé un peu à côté | hasard : moyenne et 9e dixième de tirs au hasard | rare : part des directions qui valent au moins 60 % de la clé
const fs=require('fs');const [,,f,liste,mode,duree='60']=process.argv;
const base="'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};"+/function seeded[\s\S]*?\n}/.exec(fs.readFileSync('base/outils.js','utf8'))[0];
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',f].map(x=>fs.readFileSync(x,'utf8')).join('\n')+`
const balaie=(L)=>L.map((q)=>{if(q[4]!=='c')return q;const A=[[q[0],q[1]],...q.slice(5)],X=A.map(p=>p[0]),Z=A.map(p=>p[1]),x0=Math.min(...X),x1=Math.max(...X),z0=Math.min(...Z),z1=Math.max(...Z);return [(x0+x1)/2,(z0+z1)/2,x1-x0+q[2],z1-z0+q[3]];});
const J=[[0,0],[.013,.02],[-.013,-.02],[.02,-.015],[-.02,.015]];
const tir=(ch,a,fo)=>{S=neuf();S.muet=true;S.choix=ch;lance(a,Math.min(1,fo));let k=0;while(S.phase==='tir'&&k++<2200)pas();while(encore()&&k++<2600)pas();return NIV.c?1000*S.obj.filter(o=>vise1(o)&&o.etat===2).length+S.score/50:S.score;};
const solide=(ch,a,fo,n=5)=>{let t=0;for(let i=0;i<n;i++)t+=tir(ch,a+J[i][0],fo+J[i][1]);return t/n;};
const pose1=(N)=>{NIV=N;delete N.libre;taille(N);};
const types=(N)=>[...new Set((N.t||'n').split(''))].map(c=>N.t?N.t.indexOf(c):0);
function cherche(N){pose1(N);const C=[];for(const ch of types(N))for(let a=-30;a<=30;a++)for(const fo of [.35,.65,1]){C.push([ch,a*.04,fo]);}
 for(const p of N.z)if(p[0]==='trou'||p[0]==='canon'||p[0]==='saut'||p[0]==='boule')for(const ch of types(N))for(const fo of [.4,.7,1])C.push([ch,Math.atan2(p[1]-LANCE.x,LANCE.z-p[2]),fo]);
 const R=C.map(c=>[...c,tir(...c)]).sort((x,y)=>y[3]-x[3]),S1=R.slice(0,40).map(c=>[c[0],c[1],c[2],solide(c[0],c[1],c[2])]).sort((x,y)=>y[3]-x[3]);
 const best=S1[0],rare=R.filter(c=>c[3]>=best[3]*.6).length/R.length;return {best,top:S1.slice(0,5),rare};}
function hasard(N,n=60,g=1){pose1(N);const R=seeded(g),V=[];const t=types(N);for(let i=0;i<n;i++){const L=N.o.filter(o=>!TYPES[o[0]].malus&&(!N.c||N.c[0]==='*'||o[0]===N.c[0])),o=L[Math.floor(R()*L.length)],d=R()<.6;V.push(tir(t[Math.floor(R()*t.length)],d?Math.atan2(o[1]-LANCE.x,LANCE.z-o[2])+(R()-.5)*.12:(R()*2-1)*1.15,.3+.7*Math.sqrt(R())));}V.sort((x,y)=>y-x);return {moy:V.reduce((x,y)=>x+y)/n,p90:V[Math.floor(n*.1)]};}
const ligne=(i,r,h)=>console.log(i,(NIVEAUX[i-1].c?'C':' '),'clé',Math.round(r.best[3]),'tir',(NIVEAUX[i-1].t||'n')[r.best[0]],r.best[1].toFixed(2),r.best[2],'| hasard',Math.round(h.moy),Math.round(h.p90),'| x'+(r.best[3]/Math.max(200,h.moy)).toFixed(1),'x'+(r.best[3]/Math.max(200,h.p90)).toFixed(1),'rare',Math.round(r.rare*100)+'%');
const rond=(o)=>{const T=TYPES[o[0]];if(T.r)return[[o[1],o[2],T.r]];const L=Math.max(T.w,T.d),l=Math.min(T.w,T.d)/2,n=Math.max(1,Math.ceil((L-2*l)/(l*1.2))+1),a=o[3]||0;return Array.from({length:n},(_,i)=>{const u=n>1?(i/(n-1)-.5)*(L-2*l):0,[p,q]=T.w>=T.d?[u,0]:[0,u];return[o[1]+p*Math.cos(a)+q*Math.sin(a),o[2]-p*Math.sin(a)+q*Math.cos(a),l];});};
const libre=(N,i)=>{const A=rond(N.o[i]);for(const [x,z,r] of A){if(Math.abs(x)>LX-r-.05||Math.abs(z)>LZ-r-.05)return false;if(Math.hypot(x-LANCE.x,z-LANCE.z)<1.5+r||Math.hypot(x-PANIER.x,z-PANIER.z)<1.35+r)return false;for(const p of N.z)if((p[0]==='trou'||p[0]==='laine')&&Math.hypot(x-p[1],z-p[2])<.6+r||p[0]==='canon'&&Math.hypot(x-p[1],z-p[2])<1.05+r||p[0]==='saut'&&Math.hypot(x-p[1],z-p[2])<.95+r||p[0]==='boule'&&Math.hypot(x-p[1],z-p[2])<.6+r)return false;
  if(!TYPES[N.o[i][0]].fixe)for(const [mx,mz,w,d] of balaie(N.m||[]))if(Math.hypot(x-clamp(x,mx-w/2,mx+w/2),z-clamp(z,mz-d/2,mz+d/2))<r+.04)return false;
  for(let j=0;j<N.o.length;j++)if(j!==i&&!TYPES[N.o[j][0]].tourne)for(const q of rond(N.o[j]))if(Math.hypot(x-q[0],z-q[1])<r+q[2]+.02)return false;}return true;};
for(const i of LISTE){let N=NIVEAUX[i-1],r=cherche(N);if(MODE!=='affine'){ligne(i,r,hasard(N));continue;}
 const note=(N,C)=>{pose1(N);const v=C.map(c=>solide(c[0],c[1],c[2])).sort((x,y)=>y-x),h=hasard(N,50,3);return [(v[0]+.5*(v[1]||0))/1.5/(.5*h.moy+.5*Math.max(0,h.p90)+(N.c?250:700)),v[0]];};
 const DEP=N.o.map(o=>[o[1],o[2]]),R=seeded(i),T0=Date.now();let C=r.top.slice(0,3),b=note(N,C)[0],essais=0,ok=0;
 while(Date.now()-T0<DUREE*1000){const M=JSON.parse(JSON.stringify(N));essais++;const K=M.z.filter(p=>p[0]==='canon');let bon=true;pose1(M);if(K.length&&R()<.3){const p=K[Math.floor(R()*K.length)];p[3]=+(p[3]+(R()-.5)*.3).toFixed(3);}else for(let q=0;q<1+R()*2;q++){const j=Math.floor(R()*M.o.length);if(TYPES[M.o[j][0]].fixe||TYPES[M.o[j][0]].tourne||TYPES[M.o[j][0]].geant)continue;M.o[j][1]=+(M.o[j][1]+(R()-.5)*1.1).toFixed(2);M.o[j][2]=+(M.o[j][2]+(R()-.5)*1.1).toFixed(2);bon=bon&&Math.hypot(M.o[j][1]-DEP[j][0],M.o[j][2]-DEP[j][1])<.9&&libre(M,j);}
  if(!bon)continue;const n=note(M,C);if(n[0]>b*1.01){b=n[0];N=M;ok++;if(ok%6===0){r=cherche(N);C=r.top.slice(0,3);b=note(N,C)[0];}}}
 delete N.libre;NIVEAUX[i-1]=N;ligne(i,cherche(N),hasard(N,60,9));delete N.libre;SORTIE(i,N,essais,ok);}`;
new Function('console','LISTE','MODE','DUREE','SORTIE',src)(console,liste.split(',').map(Number),mode,+duree,(i,N)=>{const L=fs.readFileSync(f,'utf8').split('\n');L[i+1]='  '+JSON.stringify(N)+',';fs.writeFileSync(f,L.join('\n'));});
