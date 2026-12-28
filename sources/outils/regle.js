// RÉGLAGE DES OBJECTIFS. Pour un nouveau niveau : l'ajouter dans niveaux.js, puis
//   node outils/audit.js 0 1 mesures-neuf.json niveaux.js 61,62   puis   node outils/regle.js mesures-neuf.json
// La courbe monte toujours un peu mais ne descend jamais sous un plancher, quel que soit le nombre de niveaux.
const fs=require('fs');
const dent=(n)=>-1.5*(((n-1)%5)-2);                                   // chaque monde commence un peu plus doux et finit un peu plus corsé
const cran=(n)=>Math.max(0,Math.min(1,(n-3)/9));                     // difficulté relevée deux fois le 28 déc. 2026 à la demande de Nico, en douceur entre les niveaux 4 et 12
const C1=(n)=>Math.max(45,55+33*Math.exp(-(n-1)/35)+dent(n)-14*cran(n));                      // débutant : 1 étoile (en %)
const C2=(n)=>30+25*Math.exp(-(n-1)/35)+dent(n)-12*cran(n);                      // habitué : 2 étoiles
const C3=(n)=>20+20*Math.exp(-(n-1)/30)+dent(n)-3*cran(n);                      // expert : 3 étoiles
const MAXN=(n)=>5+5*Math.exp(-(n-1)/20);                              // débutant : 3 étoiles, pas plus que ça
const L=fs.readFileSync('niveaux.js','utf8').split('\n'),a=Object.assign({},...process.argv.slice(2).map(x=>JSON.parse(fs.readFileSync(x))));
const q=(l,p)=>{const s=l.map(x=>x[3]===2?1e9:x[0]).sort((x,y)=>y-x);return s[Math.min(s.length-1,Math.max(0,Math.round(p/100*s.length)-1))];};
for(const k in a){const n=+k,N=JSON.parse(L[n+1].trim().replace(/,$/,''));if(N.c)continue;const r=a[k],A=N.e;
 let e1=q(r.novice,C1(n)),e2=q(r.habitue,C2(n)),e3=q(r.expert,C3(n));const plaf=q(r.expert,n<30?20:16);const nov=q(r.novice,MAXN(n));if(nov<1e8)e3=Math.max(e3,Math.min(nov,plaf));if(e3>1e8){const v=r.expert.concat(r.habitue).map(x=>x[0]).sort((x,y)=>y-x);e3=v[Math.floor(v.length*.2)];}
 const R=(x)=>Math.max(300,Math.floor(x/100)*100);e1=Math.max(R(e1),n===1?1000:500);e3=R(e3);if(e3<e1*1.35)e3=R(e1*1.35);if(!(e2>e1+.2*(e3-e1)&&e2<e1+.8*(e3-e1)))e2=e1+(e3-e1)*.5;e2=R(e2);
 N.e=[e1,e2,e3];L[n+1]='  '+JSON.stringify(N)+',';console.log(String(n).padStart(2),A.join('/').padEnd(18),'->',N.e.join('/'));}
fs.writeFileSync('niveaux.js',L.join('\n'));
