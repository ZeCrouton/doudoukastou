// Ressemblance de construction entre niveaux (murs, zones, casse, vases ; symétrie comprise). node outils/ressemble.js niveaux.js 211 : pour chaque niveau à partir du 211, les plus proches. Au-dessus de 0,5, comparer les images et redessiner.
const fs=require('fs');const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};
const N=fs.readFileSync(process.argv[2]||'niveaux.js','utf8').split('\n').filter(l=>l.startsWith('  {"lieu"')).map(l=>JSON.parse(l.trim().replace(/,$/,'')));
const T=new Function("const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;const U={uBend:{value:{set(){}}},uGlow:{},uRim:{value:{set(){}}}};"+[1,2,3,4,5,6].map(i=>fs.readFileSync('types'+i+'.js','utf8')).join('\n')+';return TYPES')();
const W=16,H=24,G=()=>new Float32Array(W*H);
const pose=(g,x,z,r,L,v=1)=>{for(let i=0;i<W;i++)for(let j=0;j<H;j++){const X=((i+.5)/W*2-1)*L[0],Z=((j+.5)/H*2-1)*L[1],d=Math.hypot(X-x,Z-z);g[i+j*W]+=v*Math.exp(-((d/(r+.55))**2));}};
const vec=(n,mir)=>{const C={},s=mir?-1:1,L=n.L||[5,8],c=k=>C[k]||=G();
 for(const m of n.m||[]){const k=Math.max(1,Math.ceil(Math.max(m[2],m[3])/.7));for(let i=0;i<k;i++){const u=(i+.5)/k-.5;pose(c('mur'),s*(m[0]+(m[2]>m[3]?u*m[2]:0)),m[1]+(m[3]>=m[2]?u*m[3]:0),.2,L);}if(m[4])pose(c('mur'+m[4]),s*m[0],m[1],1,L,2);}
 for(const z of n.z||[])pose(c('z'+z[0]),s*z[1],z[2],['vent','eau','glace','tapis'].includes(z[0])?Math.max(1,Math.min(z[3],z[4])/2||1):.9,L,2);
 if(n.tr)pose(c('train'),s*n.tr[0],n.tr[1],n.tr[2]/1.5,L,2);
 for(const o of n.o){const t=T[o[0]];if(!t)continue;const k=t.malus?'vase':t.geant?'geant':t.boom?'boum':t.tombe?'tombe':t.ressort?'ressort':t.roule?'roule':'casse';pose(c(k),s*o[1],o[2],.45,L);}
 return C;};
const cos=(a,b)=>{let x=0,p=0,q=0;for(let i=0;i<a.length;i++){x+=a[i]*b[i];p+=a[i]*a[i];q+=b[i]*b[i];}return x/Math.sqrt(p*q||1);};
const P={mur:4,vase:1,casse:1.2,boum:1.5,tombe:1.5,geant:2,train:3};
const sim=(A,B)=>{let s=0,w=0;for(const k of new Set([...Object.keys(A),...Object.keys(B)])){const p=P[k]||2;w+=p;if(A[k]&&B[k])s+=p*cos(A[k],B[k]);}return s/w;};
const V=N.map(n=>vec(n)),M=N.map(n=>vec(n,true));const d=+(process.argv[3]||211);const mec=n=>[n.s+(n.t||'n'),n.c?'C':'',n.m?'m'+n.m.length:'',...new Set((n.z||[]).map(z=>z[0])),n.tr?'train':'',n.nuit?'nuit':''].filter(Boolean).join(' ');
const out=[];for(let i=d-1;i<N.length;i++){const R=[];for(let j=0;j<N.length;j++)if(j!==i)R.push([Math.max(sim(V[i],V[j]),sim(V[i],M[j])),j+1]);R.sort((a,b)=>b[0]-a[0]);out.push([i+1,R.slice(0,4)]);}
out.sort((a,b)=>b[1][0][0]-a[1][0][0]);for(const [n,R] of out)console.log(n,mec(N[n-1]),'|',R.map(r=>r[1]+':'+r[0].toFixed(2)).join(' '));
if(process.argv[4]){const B=[];for(let i=d-1;i<210;i++);const H=[];for(let i=100;i<210;i++){let b=0;for(let j=0;j<210;j++)if(j!==i)b=Math.max(b,sim(V[i],V[j]),sim(V[i],M[j]));H.push(b);}H.sort((a,b)=>b-a);console.log('référence 101-210 : max',H[0].toFixed(2),'médiane',H[55].toFixed(2));}
