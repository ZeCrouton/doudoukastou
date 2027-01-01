// Le joueur « malin » choisit un tir qui marche encore quand on vise un peu à côté, le « hasard » n'essaie qu'un tir.
// À lancer depuis le dossier sources : node outils/audit.js 0 1 mesures-neuf.json niveaux.js 61,62
// node audit.js debut pas sortie [niveaux.js] : joue chaque niveau avec 3 types de joueurs et garde toutes les notes
const fs=require('fs');const [,,deb,inc,sortie,fich='niveaux.js',liste='']=process.argv;
const base = "'use strict';const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,smooth=t=>t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};" + /function seeded[\s\S]*?\n}/.exec(fs.readFileSync('base/outils.js', 'utf8'))[0];
const src=base+['types1.js','types2.js','types3.js','types4.js','types5.js','types6.js','sim.js',fich].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const copie=(A)=>({...A,muet:true,booms:A.booms.map(x=>({...x})),balles:[],chats:A.chats.map(c=>({...c})),sauts:[],lot:[...A.lot],obj:A.obj.map(o=>({...o})),s:{...A.s},d:{...A.d},piste:[]});
let RND;const gau=()=>(RND()+RND()+RND()+RND()-2)*1.73/1;
function tire1(ch,a,f){S.choix=ch;lance(a,Math.max(.05,Math.min(1,f)));let i=0;while(S.phase==='tir'&&i++<2200)pas();const go=S.phase;while(encore()&&i++<2600)pas();
 glisse();S.phase='vise';Object.assign(S.d,{x:PANIER.x,z:PANIER.z,vx:0,vz:0,derape:0});}
const val=()=>S.score+S.percees*(NIV.c?6e3:400)-(NIV.c?restants()*1e5-S.reste*3e3:0);
function partie(K,ba,bf,E=1){S=neuf();S.muet=true;while(S.reste&&restants()){const A=S;let b=null;for(let k=0;k<K;k++){const L=[];A.lot.forEach((x,i)=>{if(x)L.push(i)});const ch=L[Math.floor(RND()*L.length)],V=A.obj.filter(o=>o.etat!==2&&vise1(o)),Z=NIV.z.filter(p=>p[0]==='trou'||p[0]==='canon'||p[0]==='saut'||p[0]==='boule'),o=E>1&&Z.length&&RND()<.5?Z.map(p=>({x:p[1],z:p[2]}))[Math.floor(RND()*Z.length)]:V[Math.floor(RND()*V.length)],droit=o&&RND()<.6,a=droit?Math.max(-1.3,Math.min(1.3,Math.atan2(o.x-LANCE.x,LANCE.z-o.z))):(RND()*2-1)*1.15,f=.3+.7*Math.sqrt(RND());if(K===1){b={ch,a,f};break}let v=0;for(let e=0;e<E;e++){S=copie(A);tire1(ch,a+(e?gau()*ba*1.3:0),f+(e?gau()*bf*1.3:0));v+=val()/E;}if(!b||v>b.v)b={ch,a,f,v};}
  S=copie(A);tire1(b.ch,b.a+gau()*ba,b.f+gau()*bf);}
 const tout=S.obj.filter(compte).every(o=>o.etat===2),vase=S.obj.some(o=>o.T.malus&&o.etat===2);return [S.score+S.reste*500,restants(),S.reste,tout?(vase?1:2):0,S.deloges||0];}
const T0=Date.now();const L=LISTE.length?LISTE:Array.from({length:NIVEAUX.length},(_,i)=>i);const out={};
for(let q=DEB;q<L.length;q+=INC){const i=L[q],N=NIVEAUX[i];taille(N);NIV=N;const r={};for(const [nom,K,ba,bf,n,E] of [['hasard',1,.05,.07,NB[4]||0],['novice',2,.05,.07,NB[0]],['habitue',6,.035,.05,NB[1]],['expert',36,.012,.02,NB[2]],['as',120,.005,.008,NB[3]||0],['malin',+(process.env.KM||24),.012,.02,NB[5]||0,2]]){RND=seeded(i*7+K+GR);r[nom]=Array.from({length:n},()=>partie(K,ba,bf,E));}out[i+1]=r;SORT(out);}
SORT(out);console.log('fini',((Date.now()-T0)/1000).toFixed(0)+'s');`;
new Function('process','console','DEB','INC','LISTE','NB','SORT','GR',src)(process,console,+deb,+inc,liste?liste.split(',').map(x=>x-1):[],(process.env.NB||'100,60,24').split(',').map(Number),(o)=>fs.writeFileSync(sortie,JSON.stringify(o)),+(process.env.GR||0));
