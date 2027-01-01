// RÉGLAGE DES OBJECTIFS. Pour un nouveau niveau : l'ajouter dans niveaux.js, puis
//   node outils/audit.js 0 1 mesures-neuf.json niveaux.js 61,62   puis   node outils/regle.js mesures-neuf.json
//   à partir du 161 : aussi node outils/meilleur.js niveaux.js 161,162 plan.json   puis   node outils/regle.js mesures-neuf.json plan.json
// La courbe monte toujours un peu mais ne descend jamais sous un plancher, quel que soit le nombre de niveaux.
const fs=require('fs');
const dent=(n)=>-1.5*(((n-1)%5)-2);                                   // chaque monde commence un peu plus doux et finit un peu plus corsé
const cran=(n)=>Math.max(0,Math.min(1,(n-3)/9));                     // difficulté relevée deux fois le 28 déc. 2026 à la demande de Nico, en douceur entre les niveaux 4 et 12
const C1=(n)=>Math.max(45,55+33*Math.exp(-(n-1)/35)+dent(n)-14*cran(n));                      // débutant : 1 étoile (en %)
const C2=(n)=>30+25*Math.exp(-(n-1)/35)+dent(n)-12*cran(n);                      // habitué : 2 étoiles
const C3=(n)=>20+20*Math.exp(-(n-1)/30)+dent(n)-3*cran(n);                      // expert : 3 étoiles
const MAXN=(n)=>5+5*Math.exp(-(n-1)/20);                              // débutant : 3 étoiles, pas plus que ça
// À partir du niveau 101, un tir au hasard ne doit plus suffire. Les objectifs sont réglés sur le joueur « malin » (il cherche la clé du niveau),
// et la 1re étoile n'est presque jamais à la portée du hasard (9 %). Première version trop douce : Nico a eu 2 étoiles au 101 en 2 saucisses, objectif 500. Mesurer avec : NB=0,40,0,0,150,30 node outils/audit.js ...
const HAS=(n)=>9,vagues=(n)=>-2*(((n-1)%5)-2),M1=(n)=>(n>160?47-5*(n-161)/49:n>130?40-5*(n-131)/29:52-12*(n-101)/29)+vagues(n),M2=(n)=>(n>160?26-4*(n-161)/49:n>130?22-4*(n-131)/29:30-8*(n-101)/29)+vagues(n)/2,M3=(n)=>n>160?10:n>130?8:11-4*(n-101)/29;   // à partir du 161, un peu moins sévère : « faisable, parfois frustrant, pas décourageant » (Nico, 30 déc. 2026)
const L=fs.readFileSync('niveaux.js','utf8').split('\n'),a={};for(const x of process.argv.slice(2)){const o=JSON.parse(fs.readFileSync(x));for(const k in o)a[k]={...a[k],...o[k]};}for(const k in a)if(!a[k].hasard)delete a[k];
const q=(l,p,n)=>{const s=l.map(x=>x[3]===2&&!(n>100)?1e9:x[0]).sort((x,y)=>y-x);return s[Math.min(s.length-1,Math.max(0,Math.round(p/100*s.length)-1))];};
for(const k in a){const n=+k,N=JSON.parse(L[n+1].trim().replace(/,$/,''));if(N.c){if(n>100){const M=a[k].malin,H=a[k].hasard,p=(L,d)=>Math.round(100*L.filter(x=>!x[1]&&x[2]>=d).length/L.length);let d=1;while(d<N.s-1&&p(M,d)>M2(n)+8)d++;let f=d+1;while(f<N.s-1&&p(M,f)>M3(n)+8)f++;if(n>160)while(f>2&&p(M,f)<4)f--;d=Math.min(d,f-1);N.e=[1,1+d,1+f];L[n+1]='  '+JSON.stringify(N)+',';console.log(n,'cible',N.s+' saucisses',N.e.join('/'),'hasard',p(H,0),'habitué',p(a[k].habitue,0),'malin',p(M,0),p(M,d),p(M,f));}continue;}const r=a[k],A=N.e;
 if(n>100){const c=(x)=>Math.floor(x/100)*100;let e1=Math.max(n>130?2500:1500,c(Math.max(q(r.hasard,HAS(n),n)+99,q(r.malin,M1(n),n)))),e2=Math.max(c(q(r.malin,M2(n),n)),c(e1*1.2)),e3=Math.max(c(q(r.malin,M3(n),n)),c(e2*1.12),c(e1*1.45));if(n>160&&r.plan){   // le joueur qui pense sa partie entière compte autant que le joueur malin, et les étoiles restent sous la meilleure partie trouvée (node outils/meilleur.js ... sortie.json, à donner en plus des mesures)
   const mo=(p)=>(q(r.malin,p,n)+q(r.plan,p,n))/2,x=r.max;e1=Math.max(q(r.hasard,HAS(n),n)+99,mo(M1(n)));e1=c(Math.min(x*.62,Math.max(e1,x*.32,2000)));e2=c(Math.min(x*.77,Math.max(mo(M2(n)),e1*1.18)));e3=c(Math.min(x*.93,Math.max(mo(M3(n)),e1*1.35,e2*1.1)));if(n>210){   // à partir du 211 : la 1re étoile est cherchée directement, au plus près de la réussite voulue, en évitant à la fois le coup de chance et le mur
    const t=(j,e)=>100*r[j].filter(x=>x[0]>=e).length/r[j].length,bon=(e)=>(t('malin',e)+t('plan',e))/2;const pire=(e,but,has)=>Math.abs(bon(e)-but)+3*Math.max(0,t('hasard',e)-has);
    const ch=(a,b,but,has)=>{let m=c(a),v=1e9;for(let e=c(a);e<=Math.max(c(a),c(b));e+=100){const q=pire(e,but,has);if(q<=v){v=q;m=e;}}return m;};
    e1=ch(Math.max(2000,x*.2),x*.76,M1(n)+7,10);e2=ch(e1*1.15,x*.86,M2(n),4);e3=ch(Math.max(e1*1.3,e2*1.1),x*.95,M3(n),2);}
   N.e=[e1,e2,e3];
   L[n+1]='  '+JSON.stringify(N)+',';const p=(j,e)=>Math.round(100*r[j].filter(x=>x[0]>=e).length/r[j].length);console.log(n,N.e.join('/').padEnd(18),'max',String(x).padStart(5),'hasard',p('hasard',e1),'malin',p('malin',e1),p('malin',e2),p('malin',e3),'plan',p('plan',e1),p('plan',e2),p('plan',e3));continue;}
  {const f=(e)=>r.malin.filter(x=>x[0]>=e).length/r.malin.length,m=c(e2*.6);if(m>e1&&f(e1)-f(m)<.12)e1=m;}N.e=[e1,e2,e3];
  L[n+1]='  '+JSON.stringify(N)+',';const p=(j)=>Math.round(100*r[j].filter(x=>x[3]===2||x[0]>=e1).length/r[j].length);console.log(n,N.e.join('/').padEnd(18),'hasard',p('hasard'),'habitué',p('habitue'),'malin',p('malin'),p('malin')<40?'<- trop dur ou trop chanceux':'');continue;}
 let e1=q(r.novice,C1(n)),e2=q(r.habitue,C2(n)),e3=q(r.expert,C3(n));const plaf=q(r.expert,n<30?20:16);const nov=q(r.novice,MAXN(n));if(nov<1e8)e3=Math.max(e3,Math.min(nov,plaf));if(e3>1e8){const v=r.expert.concat(r.habitue).map(x=>x[0]).sort((x,y)=>y-x);e3=v[Math.floor(v.length*.2)];}
 const R=(x)=>Math.max(300,Math.floor(x/100)*100);e1=Math.max(R(e1),n===1?1000:500);e3=R(e3);if(e3<e1*1.35)e3=R(e1*1.35);if(!(e2>e1+.2*(e3-e1)&&e2<e1+.8*(e3-e1)))e2=e1+(e3-e1)*.5;e2=R(e2);
 N.e=[e1,e2,e3];L[n+1]='  '+JSON.stringify(N)+',';console.log(String(n).padStart(2),A.join('/').padEnd(18),'->',N.e.join('/'));}
fs.writeFileSync('niveaux.js',L.join('\n'));
