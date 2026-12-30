// NIVEAUX 161 À 210 : dix mondes et cinq mécaniques de décor, présentées une par une puis mélangées deux par deux. Chargé par plans.js.
// fi : mur fissuré | co : cloison coulissante | z('boule'), z('saut'), z('lustre', x, z, rayon) + objet « attache » (dans le même ordre)
module.exports=({P,M,boite,o,li,an,chem,pts,m,z,chat,C})=>{
const fi=(x,y,w,d)=>C().m.push([x,y,w,d,'f']),co=(x,y,w,d,...p)=>C().m.push([x,y,w,d,'c',...p]);
// mur percé, horizontal (H) ou vertical (V), de a à b, avec des passages [centre, largeur] ; un 3e élément 'f' bouche le passage avec un mur fissuré
const H=(y,a,b,...T)=>{let x=a;for(const [c,l,k] of T){if(c-l/2-x>.3)m((x+c-l/2)/2,y,c-l/2-x,.35);if(k)fi(c,y,l,.35);x=c+l/2;}if(b-x>.3)m((x+b)/2,y,b-x,.35);};
const V=(x,a,b,...T)=>{let y=a;for(const [c,l,k] of T){if(c-l/2-y>.3)m(x,(y+c-l/2)/2,.35,c-l/2-y);if(k)fi(x,c,.35,l);y=c+l/2;}if(b-y>.3)m(x,(y+b)/2,.35,b-y);};
const lustre=(x,y,r,ax,ay)=>{z('lustre',x,y,r);o('attache',ax,ay);};
// ---------- 33 Chantier de Pépé : le mur fissuré arrive, seul ----------
// 161 : un seul mur, une seule fissure ; de chaque côté, un vase attend les tirs approximatifs
M[161]={lieu:32,L:[6.2,10.45],s:2,t:'nm'};
P[161]=()=>{H(-.6,-6.2,6.2,[-2.6,2.4,'f']);pts(['poudre',[-2.5,-3.2],[-.1,-4.8]],['mamie',[-5,1.2],[.6,1],[3.8,-2.6]],['cone',[2.8,1.6],[5,.6]],['betonniere',[-4.6,-4.4],[1.8,-6]],['ciment',[-3.4,-6.2],[-1,-7.4]],['tonneau',[4.6,-4.8],[-5,-7.6]]);chem('echafaudage',[[3,-7],[-2.2,-9.2]],1.5);};
// 162 : la fissure d'en face mène aux vases ; la bonne est sur le côté, il faut un rebond
M[162]={lieu:32,L:[6.2,10.45],s:2,t:'nn',l:-3};
P[162]=()=>{V(1.2,-10.45,2.6,[-3.6,3,'f']);m(3.7,2.6,5,.35);H(-6.6,-6.2,1.2,[-3,2.4,'f']);pts(['mamie',[-3,-8.4],[-1.2,-8.8],[-4.8,-8.6],[2.7,1]],['poudre',[3,-3.5],[4.4,-5.6]],['betonniere',[5.1,-2],[2.7,-6.2]],['ciment',[5,-7.7],[3,-8.2]],['tresor',[4.8,.4],[2.5,-9.9]],['cone',[-5,-1],[-.6,-2]]);};
// 163 : trois bétonnières murées, une fissure de face, une de côté, une par-derrière
M[163]={lieu:32,L:[6.4,10.65],s:5,t:'nnmnb',c:['betonniere','bétonnières','bétonnière','toutes les'],l:-1.5};
P[163]=()=>{H(-6.4,-6.4,-2.4,[-4.4,2.2,'f']);V(-2.4,-10.65,-6.4);V(3.4,-3.4,.4,[-1.5,2.2,'f']);H(-3.4,3.4,6.4);H(.4,3.4,6.4);H(-7,2.2,6.4,[4,2.3,'f']);V(2.2,-10.65,-7);pts(['betonniere',[-4.4,-8.6],[5.2,-1.5],[4,-9.1]],['mamie',[-1.8,-3.8],[1.2,-5.4]],['cone',[-1.4,1.4],[-5,.6]],['poudre',[-5,-3.4]],['ciment',[-.2,-9.4]]);};
// 164 : la fissure est à l'abri derrière un mur ; c'est le baril qui l'ouvre, à condition de le faire sauter d'abord
M[164]={lieu:32,L:[6.4,10.65],s:2,t:'nn',l:-2};
P[164]=()=>{H(-2.2,-6.4,6.4,[2.2,2.6,'f']);m(2.2,.7,2.8,.35);pts(['poudre',[-3.4,-1],[-1.3,-1],[.6,-1]],['mamie',[-5.2,2.8],[5.6,2.4],[5.4,-.4]],['betonniere',[2.3,-4.7],[0,-5.2]],['poudre',[.6,-7]],['echafaudage',[-2.4,-7.2,.4]],['ciment',[4,-6.4],[-1.2,-8.8]],['tresor',[-3.6,-5],[4.8,-9.4]],['tonneau',[4.8,-4.4],[2.4,-9]],['mamie',[-5.2,-9.4]]);};
// 165 : un seul tir ; Doudou traverse le mur et son élan met le feu à la file de barils
M[165]={lieu:32,L:[6.4,10.85],s:1,t:'n',l:3.4};
P[165]=()=>{H(.4,-6.4,6.4,[-1.8,2.3,'f']);chem('poudre',[[-2.6,-1.6],[-4.2,-4],[-1.6,-6],[2.2,-6.6],[4.6,-8.4]],2.4);pts(['betonniere',[-4.8,-6.4],[.2,-8]],['echafaudage',[.4,-4.4],[4.4,-5,.9]],['ciment',[-2.8,-8],[2.6,-9.2]],['tresor',[-.4,-9.8],[5.2,-10]],['mamie',[.6,1.6],[-4.4,1.8],[2.6,-2.2]],['tonneau',[4.8,-2]],['cone',[5,2.6]]);};
// ---------- 34 Boulodrome : la boule de pétanque arrive, seule ----------
// 166 : la boule est dans l'axe des bouteilles ; encore faut-il que Doudou la prenne bien droite
M[166]={lieu:33,L:[6.2,10.45],s:2,t:'nn',l:-3};
P[166]=()=>{z('boule',-1.6,3.4);li('sirops',-.5,-.4,1.3,-6.8,4);pts(['barbecue',[2,-9]],['mamie',[-3.2,-2.8],[2.4,-1.4],[-1.6,-6.4]],['olivier',[-4.8,-1.4],[4.8,-2.8],[4,-9.6]],['banc',[-5,-5.2,1.57],[4.9,-6.4,1.57]],['accordeon',[-.2,-9.4]],['cone',[4.4,2]]);};
// 167 : tout droit, la boule file chez Mémé ; par la bande de droite, elle prend la grande diagonale
M[167]={lieu:33,L:[6.2,10.65],s:2,t:'nb',l:1.2};
P[167]=()=>{z('boule',4.1,1.8);H(.7,-6.2,1.4);li(['sirops','olivier','sirops','accordeon'],2,-.4,-2.2,-4.8,4);pts(['barbecue',[-3.7,-6.5]],['mamie',[4.9,-2],[5,-4.6],[-1.6,-1.2]],['banc',[-5.2,-4.4,1.57]],['trophees',[3.6,-9.4]],['olivier',[-4.6,-8.4],[-2,-8.2]],['cone',[-3,3.4]],['tonneau',[.6,-9.4]],['sirops',[2,-6.6]]);};
// 168 : trois oliviers, deux boules, un mur
M[168]={lieu:33,L:[6.4,10.85],s:5,t:'nnbnm',c:['olivier','oliviers','olivier','tous les']};
P[168]=()=>{z('boule',-2.4,2.2);z('boule',3.2,-2.4);H(-3.4,-6.4,-1.4,[-4,2.3,'f']);m(-1.4,-6,.35,5.4);m(5.3,-5.6,2.2,.35);m(4.9,3,3,.35);pts(['olivier',[-4.2,-5.7],[4.8,-7.4],[5.2,1.6]],['mamie',[.4,-2.6],[1.4,-8.6],[-5.2,-1]],['sirops',[.8,-6]],['banc',[-4,-9.8]]);};
// 169 : la boule réveille la file de vitrines, qui tombe en dominos jusqu'au fond
M[169]={lieu:33,L:[6.4,10.85],s:2,t:'nn',l:-1.2};
P[169]=()=>{z('boule',3.6,1);V(1.4,-10.85,-1);H(-1,1.4,6.4,[3.9,2]);chem('trophees',[[4.1,-3.2],[4.5,-5.4],[3.2,-7.4]],1.45);pts(['barbecue',[2.5,-9.1]],['sirops',[5.8,-3.6],[2.4,-4.4],[5.6,-7.4],[2.4,-6]],['accordeon',[4.6,-9.8]],['mamie',[-1,-2.2],[.1,-5.6],[-4.6,.4]],['olivier',[-4.6,-3.8],[4.2,-8.6]],['banc',[-3,-6.2]],['sirops',[-1.8,-8.6]]);};
// 170 : un seul tir ; la boule perce le mur et allume les barbecues de l'autre côté
M[170]={lieu:33,L:[6.4,10.85],s:1,t:'n',l:-3.6};
P[170]=()=>{z('boule',-1,3.2);H(-1,-6.4,6.4,[1.3,2.3,'f']);pts(['olivier',[-.1,1.2]]);chem('barbecue',[[2.7,-3.8],[4.2,-6.4],[1.4,-8],[-2.2,-7],[-4.4,-4.6]],2.4);pts(['sirops',[4.8,-4.4],[2.6,-9.8],[-.4,-9.2],[-4,-8.8]],['accordeon',[-2.4,-4.8],[1,-6]],['banc',[5,-9.2,1.57]],['mamie',[-3.2,.6],[3.8,.8],[-.6,-3]],['parasol',[-5,-2.6]]);};
// ---------- 35 Opéra : le lustre arrive, seul ----------
// 171 : l'orchestre est sous le lustre, la corde est attachée dans la coulisse
M[171]={lieu:34,L:[6.2,10.45],s:2,t:'nn',l:-1};
P[171]=()=>{lustre(-1.4,-5.4,2.4,4.9,-3.4);m(3.4,-2,.35,3.6);an(['contrebasse','partitions','harpe'],-1.4,-5.4,1.55,6);pts(['piano',[-1.4,-5.4]],['mamie',[-4.8,-3.4],[1.6,-3],[-1.4,-1.8]],['rideau',[-4.6,-9.4],[4.4,-9.4]],['partitions',[5,1.4]],['trone',[-5,1]]);};
// 172 : deux cordes ; celle de devant fait tomber le lustre chez Mémé, la bonne est au fond
M[172]={lieu:34,L:[6.2,10.65],s:2,t:'nm',l:2.6};
P[172]=()=>{lustre(3.6,-5.8,2,-.2,-1.4);lustre(-3.4,-2.8,2.5,4.9,-9.5);m(4.8,-8.1,2.8,.35);an('mamie',3.6,-5.8,1.2,3,{d:20,f:260});pts(['contrebasse',[-4.6,-2],[-2.4,-3.8]],['harpe',[-3.4,-1.6],[-4.8,-4]],['piano',[-3.2,-2.8]],['partitions',[-2.2,-1.6]],['rideau',[-3.4,-9.4]],['trone',[-.6,-6.6]],['mamie',[-1,-4.4]],['partitions',[5,1]]);};
// 173 : trois harpes, dont deux sous des lustres
M[173]={lieu:34,L:[6.4,10.85],s:5,t:'nnmnb',c:['harpe','harpes','harpe','toutes les'],l:-2};
P[173]=()=>{lustre(4.5,-8,2,-4.9,-2.4);lustre(-4.5,-8,2,5,-1.6);H(-5.8,2.6,6.4);V(2.6,-8.8,-5.8);H(-6.4,-6.4,-2.6);V(-2.6,-8.6,-6.4);m(-3.4,-1,.35,3);m(3.6,-.4,.35,3);pts(['harpe',[4.6,-7.4],[-4.6,-7.9],[.4,-3.6,.6]],['mamie',[1.2,-1.6],[-1.4,-4.4]],['contrebasse',[0,-9.4]],['partitions',[4.8,2.2]]);};
// 174 : chaque lustre tombe sur la corde du suivant
M[174]={lieu:34,L:[6.4,10.85],s:2,t:'nn',l:-3.2};
P[174]=()=>{lustre(2.4,-2.8,1.9,5,1.4);lustre(3.6,-7.6,1.9,2.6,-3.4);lustre(-2.4,-6.4,2.7,3.8,-8);m(3.6,1.8,.35,3);pts(['mamie',[.8,-1],[1.2,-5.2],[5.2,-4.6]],['partitions',[1.4,-2.2],[3.4,-2]],['trone',[4.8,-7]],['contrebasse',[-4.2,-6.6],[-1.2,-7.8],[-.8,-5.2]],['harpe',[-2.6,-8.4],[-2.4,-4.6]],['piano',[-2.6,-6.4]],['mamie',[-3.6,-3.2],[.6,-7.6]],['rideau',[-4.4,-.4,1.2]]);};
// 175 : un seul tir ; les rideaux tombent l'un après l'autre jusqu'à la corde
M[175]={lieu:34,L:[6.4,11.05],s:1,t:'b',l:.4};
P[175]=()=>{H(3.2,-6.4,6.4,[-3.6,2.4]);chem('rideau',[[-3.6,.9],[-4.4,-2.4],[-1.4,-5]],1.6);lustre(3.4,-6.6,2.8,-.8,-5.6);an(['contrebasse','harpe','partitions'],3.4,-6.6,1.9,7);pts(['piano',[3.4,-6.6]],['trone',[-4.6,-7.6]],['chandelier',[-2.4,-8.6],[-5.4,-5.2]],['mamie',[-1.2,.4],[1.4,-2.4],[4.4,-2.2],[-.4,4.6]],['partitions',[4.8,1.2]]);};
// ---------- 36 Au-dessus des nuages : le trampoline arrive, seul ----------
// 176 : la force décide de l'endroit où l'on retombe ; trop fort, c'est chez Mémé
M[176]={lieu:35,L:[6.2,10.45],s:2,t:'nb'};
P[176]=()=>{z('saut',0,4);m(0,.8,12.4,.35);an(['etoile','barbapapa'],-.2,-2.8,1.35,6);pts(['orage',[-.2,-2.8]],['mamie',[-1,-7.4],[1,-7.8],[0,-9.2],[3.4,-1]],['montgolfiere',[-4.6,-5]],['arcenciel',[4.2,-5.4,.6]],['etoile',[-4.6,-1.4],[4.8,-8.8]],['barbapapa',[4.8,2.6]]);};
// 177 : un trampoline en cache un autre
M[177]={lieu:35,L:[6.2,10.65],s:2,t:'nn',l:3};
P[177]=()=>{z('saut',.4,5);z('saut',-3.5,-3.9);m(0,1.4,12.4,.35);H(-5.5,-6.2,-1.2);V(-1.2,-8.7,-5.5);an(['etoile','barbapapa','etoile'],-3.7,-7.8,1.4,6);pts(['orage',[-3.7,-7.8]],['mamie',[-.6,-3],[1,-6.4],[-5.2,-1.6]],['arcenciel',[3.8,-3.4,.5]],['montgolfiere',[4.6,-6.6],[1,-9.4]],['etoile',[2.2,-1],[3,-8.8]],['barbapapa',[5,-9.4]]);};
// 178 : trois montgolfières, trois îles
M[178]={lieu:35,L:[6.4,10.85],s:5,t:'nnbnm',c:['montgolfiere','montgolfières','montgolfière','toutes les']};
P[178]=()=>{z('saut',-3.4,3.8);z('saut',3.4,3.8);H(-1.6,-6.4,-2.8);V(-2.8,-5,-1.6);H(0,2.8,6.4);V(2.8,-3.8,0);H(-6.6,-1.7,1.7);V(-1.7,-8.9,-6.6);V(1.7,-8.9,-6.6);pts(['montgolfiere',[-4.6,-3.4],[4.6,-1.8],[0,-7.9]],['mamie',[-4.6,-7.8],[4.6,-6.4],[0,-1.8]],['orage',[4.6,-9.2]],['etoile',[-5,-9.8]],['arcenciel',[0,1]]);};
// 179 : le trampoline est dans un renfoncement : il faut y arriver par la bande
M[179]={lieu:35,L:[6.4,10.85],s:2,t:'nn',l:1.4};
P[179]=()=>{z('saut',-4.4,3);m(-2.6,4.2,.35,3.4);m(0,.6,12.8,.35);pts(['orage',[-1.4,-3],[1,-5],[3.6,-6.4]],['etoile',[-3,-3.8],[-.6,-1.4],[2.6,-3.8],[.4,-7],[5.2,-5.2]],['montgolfiere',[-1,-5.4],[5.2,-7.8]],['arcenciel',[3,-8.6,.5]],['mamie',[-4.6,-1.4],[-4.4,-5],[-3,-7.6],[5,-2],[1.8,-1.4]],['barbapapa',[3,3],[-4.6,-9.6]]);};
// 180 : un seul saut, pile sur la corde du lustre
M[180]={lieu:35,L:[6.4,11.05],s:1,t:'n',l:-2.4};
P[180]=()=>{z('saut',.4,4.2);m(0,1,12.8,.35);lustre(-2.6,-5.6,2.8,3.8,-2.6);an(['etoile','barbapapa','etoile'],-2.6,-5.6,1.9,7);pts(['montgolfiere',[-2.6,-5.6]],['orage',[.6,-6.8]],['arcenciel',[3,-8.6,.4]],['etoile',[4.8,-7]],['mamie',[1.4,-1.4],[2.2,-4.8],[5.4,-4.6],[-4.8,-1.4]],['barbapapa',[-4.8,3]]);};
// ---------- 37 Maison japonaise : la cloison coulissante arrive, seule ----------
// 181 : deux portes, deux tirs ; la cloison ferme l'une, puis l'autre
M[181]={lieu:36,L:[6.2,10.45],s:2,t:'nn'};
P[181]=()=>{H(-1,-6.2,6.2,[-3.4,2.7],[3.4,2.7]);m(0,-5.8,.35,9.2);co(3.4,-.55,3,.3,[-3.4,-.55]);pts(['petards',[-4,-4],[-2.6,-6.4]],['bonsai',[-5.2,-5.8],[-1.4,-4.6]],['lanterne',[-4.6,-7.6],[-1.2,-8]],['sushis',[-3.4,-9]],['petards',[4,-4],[2.4,-6.4]],['tambour',[1.5,-4.4],[4.8,-7.2]],['bonsai',[5.2,-5.4]],['sushis',[2.6,-9]],['mamie',[-1.4,-2.2],[1.4,-2.2],[0,1.6]],['lanterne',[-5,2.4]]);};
// 182 : le dojo a deux entrées, jamais ouvertes en même temps
M[182]={lieu:36,L:[6.2,10.65],s:2,t:'nm',l:-2.4};
P[182]=()=>{boite(-.8,-5,6,5.8,{s:[-1,2.3],e:[0,2.3]});co(-1.8,-1.7,2.7,.3,[1.4,-1.7]);co(2.6,-7.9,.3,2.7,[2.6,-5]);an(['bonsai','lanterne','tambour'],-1.2,-5.2,1.8,6);pts(['petards',[-1.2,-5.2]],['petards',[1.2,-5]],['sushis',[-2.6,-7.2]],['mamie',[-1.8,.6],[4.8,-2.4],[4.9,-7.6]],['tresor',[1.2,-7]],['lanterne',[4.6,1]],['bonsai',[-5.2,-3],[-5.2,-8.4]],['tambour',[4.6,-9.8]]);};
// 183 : trois tambours dans trois niches, la cloison en garde toujours une
M[183]={lieu:36,L:[6.4,10.85],s:4,t:'nnbn',c:['tambour','tambours','tambour','tous les'],l:-1};
P[183]=()=>{H(-4.6,-6.4,6.4,[-4.2,2.4],[0,2.4],[4.2,2.4]);m(-2.1,-7.7,.35,6);m(2.1,-7.7,.35,6);co(0,-4.1,2.7,.3,[-4.2,-4.1],[4.2,-4.1]);m(1.6,-1,3.4,.35);pts(['tambour',[-4.4,-7.4],[0,-7.6],[4.4,-7.4]],['mamie',[-.6,-9.8],[4.4,-9.6],[-3,-1.4]],['bonsai',[4.8,.4]],['lanterne',[-4.8,1]],['petards',[-5,-9.4]]);};
// 184 : au premier tir la cloison renvoie la saucisse au bon endroit, au second elle n'est plus là
M[184]={lieu:36,L:[6.4,10.85],s:2,t:'nn',l:-3.6};
P[184]=()=>{m(-1.6,-1.2,.35,7.4);H(-3.4,-6.4,-1.6);co(3.2,-1.6,.3,3.4,[3.2,2.2]);m(1,-4.8,5.4,.35);pts(['petards',[-3.6,-5.6],[-3,-7.6],[.4,-7.8]],['tambour',[-5.2,-6.4],[2.2,-6.8]],['sushis',[-4.8,-9],[2.2,-9.2]],['bonsai',[-1.2,-9.6],[-1.4,-6.2]],['lanterne',[-3,-9.8],[4.8,-6.6]],['petards',[0,-2.8]],['bonsai',[-.6,-1],[1.6,-3.6]],['mamie',[5.2,-1],[5.4,-4],[-4.6,-1.4],[1.2,.8]],['tresor',[4.6,-9.4]],['tambour',[-4.4,1.6]]);};
// 185 : le sumo n'est visible qu'au deuxième tir ; garde la bonne saucisse pour lui
M[185]={lieu:36,L:[6.4,11.05],s:3,t:'nbm'};
P[185]=()=>{boite(0,-5.8,6.4,6.4,{s:[0,2.6]});co(0,-2.15,3,.3,[3.1,-2.15],[-3.1,-2.15]);o('sumo',0,-6.6);pts(['petards',[-2.2,-4.2],[2.2,-4.2],[-2.2,-8.3],[2.2,-8.3]],['sushis',[-2.2,-6.2],[2.2,-6.2]],['mamie',[-4.9,-4],[4.9,-4],[1.8,.4]],['lanterne',[-4.8,-8.6],[4.8,-8.6]],['bonsai',[-5,1.4],[4.6,.6]],['sushis',[-3,-.4]],['tambour',[0,-10.3],[-4.9,-6.4],[4.9,-6.4]]);};
// ---------- 38 Far West : boules et murs fissurés ----------
// 186 : la banque est murée, les cactus arrêtent la saucisse mais pas la boule
M[186]={lieu:37,L:[6.2,10.65],s:3,t:'nnm',l:3};
P[186]=()=>{z('boule',.6,2.8);H(-4.4,-6.2,-1,[-2.8,2.4,'f']);V(-1,-10.65,-4.4);pts(['cactus',[-.8,-.4],[-1.6,-2.2]],['poudre',[-3.4,-6.2]],['tresor',[-5,-5.8],[-2,-7.6],[-4.8,-8]],['saloon',[-3.2,-9.4]],['mamie',[-3.8,-1.6],[1.4,-3],[.6,-7]],['totem',[4.4,-4,.3]],['tonneau',[3,-8.4],[5,-7]],['cactus',[4.8,1]]);};
// 187 : pas de nouveauté ici, un canon et une rue de totems
M[187]={lieu:37,L:[6.2,10.65],s:2,t:'nb',l:-3.4};
P[187]=()=>{z('canon',4.6,2.2,-1);H(1,-6.2,.2);H(-2.8,2,6.2);chem('totem',[[-2.8,-1.6],[-4.2,-4.4],[-2.4,-7.4],[3.2,-8]],1.5);pts(['poudre',[4.6,-6.4]],['saloon',[-4.6,-8.8],[.4,-9.8]],['tonneau',[-1.2,-5],[-5,-1]],['tresor',[2.2,-5.4],[5,-9.2]],['mamie',[.9,-2.6],[-.2,-4],[-4.4,2.2],[4.8,-4.4]],['cactus',[4.6,-.8]]);};
// 188 : trois coffres au trésor : un muré, un au bout de la boule, un par le terrier
M[188]={lieu:37,L:[6.4,10.85],s:5,t:'nnbnm',c:['tresor','trésors','trésor','tous les'],l:1.6};
P[188]=()=>{z('boule',-1.6,2.6);z('trou',5,2.4,1);z('trou',4.4,-9.4,1);H(-5.9,2.4,6.4);V(2.4,-10.85,-5.9);H(-2.6,-6.4,-1.6,[-4,2.3,'f']);m(-1.6,-4.6,.35,4);pts(['tresor',[-4.4,-4.8],[4.6,-7.2],[-1.6,-8.8]],['cactus',[-2.8,.2],[.6,-6.2]],['mamie',[-5,-.8],[.8,-3.4],[.8,-9.4]],['saloon',[-4.8,-9.6]],['totem',[3.6,-2.6,.4]]);};
// 189 : l'attaque du train ; la boule passe entre deux wagons
M[189]={lieu:37,L:[6.6,11.05],s:2,t:'nn',l:-2.8};
P[189]=()=>{C().tr=[0,-4,4.3];for(let i=0;i<3;i++)o(i?'wagon':'loco',0,-4,i*.4);z('boule',-1.6,4);boite(0,-4,4.8,4.6,{n:[0,2],s:[0,2.4]});fi(0,-1.7,2.4,.35);pts(['poudre',[.2,-3.6],[-1.2,-5]],['tresor',[-1.4,-3.2],[1.5,-5.2]],['saloon',[.2,-5.4]],['tonneau',[1.6,-3.4]],['mamie',[-3,1.4],[3.4,1.6],[0,-9.6]],['totem',[-5,-9.8,.6],[5,-9.8,-.6]],['cactus',[5.6,0]]);};
// 190 : un seul tir ; boule, mur, barils, totems
M[190]={lieu:37,L:[6.6,11.05],s:1,t:'m',l:3.8};
P[190]=()=>{z('boule',1.4,3.4);H(-.8,-6.6,6.6,[-.7,2.4,'f']);chem('poudre',[[-2,-3.4],[-4.2,-5.4]],2.4);chem('totem',[[-4,-7.6],[-1.6,-9.2],[4.6,-8.6]],1.5);pts(['poudre',[.4,-4.6],[2.6,-5.8]],['saloon',[4.4,-4,.4],[.6,-7]],['tresor',[-.8,-6],[5.4,-7]],['tonneau',[-5.6,-3.6],[2.2,-3]],['mamie',[-3,.6],[3.6,.8],[5.4,-1.8]],['cactus',[-5,2.4],[.4,1]]);};
// ---------- 39 Casino : lustres et cloisons ----------
// 191 : la corde n'est à découvert qu'un tir sur deux
M[191]={lieu:38,L:[6.2,10.65],s:3,t:'nnn',l:-1.6};
P[191]=()=>{lustre(-2,-6,2.5,4.9,-4.8);boite(4.6,-4.8,3.2,3.2,{o:[0,2.4]});co(2.65,-4.8,.3,2.7,[2.65,-1.4]);an(['jetons','jackpot'],-2,-6,1.7,6);pts(['roulette',[-2,-6]],['mamie',[-3.8,-2.8],[-.8,-3],[-5.2,-9]],['jackpot',[4.4,-9]],['jetons',[-4.8,1],[5,1.4]],['roulette',[1.6,-9.4]]);};
// 192 : trois lustres, deux saucisses : suivre les cordes avant de choisir
M[192]={lieu:38,L:[6.4,10.85],s:2,t:'nn'};
P[192]=()=>{lustre(4.2,-7.2,2,-4.8,-1);lustre(0,-8.2,2.1,4.9,-1.8);lustre(-4.2,-6.4,2.1,0,-3.6);m(-3.2,.2,.35,3);m(3.2,-.8,.35,3);pts(['roulette',[4.2,-7.2]],['jackpot',[3,-8.4],[5.4,-8.4],[5.2,-5.8]],['mamie',[-4.6,-5.4],[-3.4,-7],[-5.2,-7.4],[0,-.8]],['jetons',[-1.2,-8],[1.2,-8.8],[0,-6.9]],['mamie',[0,-9.6]],['jackpot',[2.9,-6]],['roulette',[-4,2.6]]);};
// 193 : trois machines à sous
M[193]={lieu:38,L:[6.4,10.85],s:5,t:'nnmnb',c:['jackpot','jackpots','jackpot','tous les'],l:2.4};
P[193]=()=>{lustre(-4.4,-6.9,1.9,4.9,-6);H(-4.8,-6.4,-2.4);V(-2.4,-8.6,-4.8);m(4.9,2.4,3,.35);co(0,-2.5,3.2,.3,[-3.4,-2.5],[3.4,-2.5]);m(3.4,-4.9,.35,2);pts(['jackpot',[-4.4,-6.8],[5,.8],[.4,-8.4]],['mamie',[-1,-5.4],[2,-8.2],[-4.6,-1]],['jetons',[5,-9.6]],['roulette',[-4,2.2]]);};
// 194 : la pelote autour de la table, et le lustre en cadeau
M[194]={lieu:38,L:[6.4,10.85],s:2,t:'nn',l:1.6};
P[194]=()=>{z('laine',1.4,6.6);an(['jetons','jackpot'],1.6,-1.6,1.7,7);pts(['roulette',[1.6,-1.6]]);lustre(-3.4,-7.2,2.3,4.6,-7);pts(['jackpot',[-4.6,-7.6],[-2.2,-8.2]],['roulette',[-3.4,-6.4]],['jetons',[-4.6,-5.8]],['mamie',[-2.4,-2],[5.4,-3.4],[1,-7.6],[-4.8,-1]],['jackpot',[1.6,-10.1]]);};
// 195 : un seul tir ; le premier lustre tombe à côté de la boule, qui file vers la deuxième corde
M[195]={lieu:38,L:[6.6,11.05],s:1,t:'b',l:-2.6};
P[195]=()=>{lustre(4.4,-2.6,1.9,2.3,1.6);lustre(-3,-7,2.9,-3.2,-2.8);z('boule',2.9,-2.7);H(.2,.8,3.8);V(.8,.2,3.2);pts(['jetons',[1,-2.8],[-1,-2.8]],['jackpot',[5.2,-1.6],[4.6,-4]]);an(['jackpot','jetons','jackpot'],-3,-7,2,7);pts(['roulette',[-3,-7]],['mamie',[-1.6,.6],[1.6,-5.2],[-5.4,-1]],['roulette',[3.6,-8.4]],['jetons',[5.4,-6],[1.2,-9.8]],['jackpot',[-5.4,2.4]]);};
// ---------- 40 Sous-marin : trampolines, écoutilles fissurées, tunnels ----------
// 196 : trois compartiments ; chaque écoutille ouverte sert aux tirs suivants
M[196]={lieu:39,L:[6.2,10.85],s:3,t:'nnm',l:2};
P[196]=()=>{H(1.4,-6.2,6.2,[-3,2.4,'f']);H(-2.6,-6.2,6.2,[2.8,2.4,'f']);H(-6.6,-6.2,6.2,[-3,2.4,'f']);pts(['torpille',[-3,-1.1,1.57]],['scaphandre',[-5.2,-.6],[-1,-.4]],['perle',[.6,-1.2]],['mamie',[.4,3],[4.9,-1],[-5,-4.4]],['torpille',[2.7,-5,1.57]],['sonar',[4.9,-4.6]],['perle',[.6,-4.6],[-1.2,-5]],['torpille',[-3,-8.9,1.57]],['perle',[-1,-8.4],[-5,-8.6]],['tresor',[-1,-10],[1.6,-9]],['sonar',[4,-10.1]],['scaphandre',[4.8,3]]);};
// 197 : l'eau freine Doudou ; mieux vaut sauter par-dessus
M[197]={lieu:39,L:[6.2,10.85],s:2,t:'nn',l:3.2};
P[197]=()=>{z('eau',0,-.4,12.4,3);z('saut',.8,4);H(-3,-6.2,6.2,[4.6,2]);pts(['torpille',[-2.6,-5.4,.4],[-.4,-7.2,1.2],[2.2,-8.2,.3]],['perle',[-4.2,-6.2],[-1.6,-8.8],[.8,-5.2]],['sonar',[-4.6,-9.2,.5],[4.4,-9.8]],['scaphandre',[-5,-4],[3.4,-6]],['mamie',[4.8,-4.8],[2.6,2],[-3.4,2.6],[-.2,-4.2]],['tresor',[.4,-10.1]]);};
// 198 : trois perles
M[198]={lieu:39,L:[6.4,10.85],s:5,t:'nnbnm',c:['perle','perles','perle','toutes les'],l:-2};
P[198]=()=>{z('saut',-4.2,2.4);H(-3.8,-6.4,-3);V(-3,-5.8,-3.8);H(-5.6,2.6,6.4,[4.5,2.3,'f']);V(2.6,-10.85,-5.6);z('trou',5.2,1.8,1);z('trou',-.8,-9.7,1);H(-7.6,-1.8,2.6);V(-1.8,-10.85,-7.6);pts(['perle',[-4.8,-5.6],[4.5,-7.8],[1,-9]],['mamie',[1.4,-2.4],[-1.2,-5.6],[2.6,-4]],['torpille',[4.8,-2.4,.3]],['scaphandre',[-5,-9.4]],['sonar',[1.4,1.2]]);};
// 199 : le bon tunnel n'est accessible que lorsque la cloison s'écarte
M[199]={lieu:39,L:[6.4,11.05],s:3,t:'nnb',l:1.6};
P[199]=()=>{z('trou',-4.6,1.6,1);z('trou',-3.4,-6.6,1);z('trou',4.6,.8,2);z('trou',4.5,-9.4,2);H(-4.8,-6.4,-1);V(-1,-11.05,-4.8);H(-5,2.8,6.4);V(2.8,-11.05,-5);co(-4.4,3.2,3,.3,[-1.2,3.2]);pts(['torpille',[-4.6,-8.4,.5]],['perle',[-2,-9],[-1.9,-6],[-5.4,-6]],['tresor',[-3.2,-10]],['mamie',[4.6,-6.4],[-1.4,-1.6]],['sonar',[4,-7.9]],['scaphandre',[1,-3.8],[.8,-9.6]],['sonar',[1,-1.4,.4]],['perle',[.9,-6.6]]);};
// 200 : un seul tir ; les torpilles font sauter les écoutilles l'une après l'autre
M[200]={lieu:39,L:[6.6,11.05],s:1,t:'n',l:-3.8};
P[200]=()=>{H(1,-6.6,6.6,[2.2,2.4,'f']);H(-3,-6.6,6.6,[-2.8,2.4,'f']);H(-7,-6.6,6.6,[2.6,2.4,'f']);pts(['torpille',[2.3,-1,1.57],[0,-1.4,1.57],[-2.2,-1.7,1.57],[-2.4,-4.4,1.57],[-.2,-5,1.57],[1.9,-5.7,1.57],[2.4,-8.4,1.57],[.2,-9,1.57]],['perle',[4.9,-1.2],[-4.8,-1.2],[-4.8,-5.6],[4.6,-5]],['sonar',[-2,-9.8],[4.8,-10.2]],['tresor',[1.6,-10.4],[4.8,-8.2]],['scaphandre',[-5,-9]],['mamie',[-.4,3.2],[4.8,3],[-5,-3.9]]);};
// ---------- 41 Dans le gâteau géant : canon, crème qui glisse, et tout ce qu'on a appris ----------
// 201 : retomber pile au milieu des bougies
M[201]={lieu:40,L:[6.2,10.65],s:2,t:'nn',l:-2};
P[201]=()=>{z('saut',.4,4);m(0,.9,12.4,.35);an('bougie',2.8,-3,1.45,8);pts(['cola',[2.8,-3]]);pts(['mamie',[.4,-2.2],[5.4,-3.6],[2.4,-6.2],[-2.4,-1]],['macarons',[-4,-4.4],[-1.6,-6.8]],['fraise',[-5,-1.2],[5,-8.6]],['sucettes',[-4.6,-8.4],[.6,-9.4]],['gateau',[-2,-9.6],[5,2.4]]);};
// 202 : la crème glisse : doser pour frapper la fissure sans finir chez Mémé
M[202]={lieu:40,L:[6.2,10.65],s:3,t:'nnm',l:2.6};
P[202]=()=>{z('glace',0,2,12.4,5);H(-1.4,-6.2,2.6,[-3.4,2.4,'f']);m(2.6,-5.8,.35,9);pts(['mamie',[4.4,-3],[4.6,-5],[4.2,-7],[-.8,.2]],['cola',[-3.8,-4.4],[-1.6,-6]],['macarons',[-5,-6],[-.2,-4]],['bougie',[-3.4,-7.4],[-.4,-7.8],[1.2,-5.8]],['fraise',[-5,-8.8],[1,-9.4],[1.2,-3]],['sucettes',[-2.4,-9.6]],['gateau',[4.4,-9.4],[5,2.8]]);};
// 203 : souffler les bougies
M[203]={lieu:40,L:[6.4,10.85],s:5,t:'nnbnm',c:['bougie','bougies','bougie','toutes les'],l:0};
P[203]=()=>{z('saut',-2.8,3.8);z('boule',3,2.6);H(-1.8,-6.4,-2.4);V(-2.4,-5.6,-1.8);m(1.6,-3.4,.35,5);pts(['bougie',[-5,-4],[-3.8,-3.4],[4.4,-1.8],[4.8,-4.8],[-.2,-8.6]],['mamie',[0,-1.4],[1.6,-7.4],[-3,-7.6]],['cola',[-4.8,-9]],['macarons',[3.6,-8.8]],['fraise',[-5,1.6]]);};
// 204 : le tapis amène Doudou de travers sur la boule
M[204]={lieu:40,L:[6.4,10.85],s:2,t:'nb',l:3};
P[204]=()=>{z('tapis',-2.4,3,7.6,2.2,-5,0);z('boule',-3.6,1.2);H(-1.2,-6.4,1.6,[-4.6,2.3,'f']);m(1.6,-3.2,.35,4.4);pts(['cola',[-4.6,-3.8],[-2.4,-4.6],[-.4,-6.2]],['macarons',[-5.2,-6],[-.2,-3.4]],['bougie',[-3.2,-6.8],[1.6,-7.4],[-5,-8.6]],['fraise',[-1.4,-8.4],[3.4,-8]],['sucettes',[.6,-9.6],[4.8,-5.6]],['gateau',[-3.4,-9.8]],['mamie',[3.6,-2.4],[.4,.4],[4.8,.6],[3,-5.4]]);};
// 205 : la cerise sur le gâteau, c'est le lustre
M[205]={lieu:40,L:[6.6,11.05],s:2,t:'nn',l:-3};
P[205]=()=>{lustre(-1.6,-5.8,2.7,5,-8.8);o('montee',-1.6,-5.8);m(3.2,-6.6,.35,3.6);an(['bougie','fraise'],-1.6,-5.8,2.5,8);pts(['mamie',[1.6,-1.4],[-4.4,-2],[5.4,-1.8],[1.6,-9.4]],['cola',[-5,-8.8]],['macarons',[5.2,-5],[-4.8,2]],['sucettes',[3.6,-10.2],[-1.6,-10.2]],['gateau',[5.2,1.4]]);};
// ---------- 42 Le rêve de Doudou : tout se mélange, et on flotte un peu ----------
// 206 : saute-mouton
M[206]={lieu:41,L:[6.2,10.85],s:2,t:'nn',l:-3,lune:true};
P[206]=()=>{z('saut',-1.6,4.4);z('saut',1.8,-3.6);m(0,1.4,12.4,.35);li('mouton',-.4,-.4,1,-1.8,2);H(-5.4,1,6.2);V(1,-8.8,-5.4);pts(['reveil',[3.5,-7.6]],['mouton',[2.2,-8.8],[4.8,-8.6],[5,-6.6],[2.2,-6.6]],['reveil',[-3.2,-5]],['osgeant',[-4,-3,.5],[-3.6,-8.6]],['gamelle',[-1,-5.6],[-3.6,-6.8]],['mamie',[4.8,-2.4],[-2,-1],[-1,-9.4],[-5.4,-5]]);};
// 207 : Bidouchon s'est glissé dans le rêve ; la cloison lui sert de cachette
M[207]={lieu:41,L:[6.4,10.85],s:2,t:'nm',l:1.4};
P[207]=()=>{H(-3,-6.4,6.4,[-3.6,2.6],[3.6,2.6]);co(-3.6,-2.55,2.9,.3,[3.6,-2.55]);m(0,-6.95,.35,7.8);chat('gamelle',4.8,-7);chat('gamelle',-4.6,-7.6);pts(['reveil',[3.4,-5.4],[-3.4,-5.6],[-1.6,-9.4],[2.2,-8]],['mouton',[1.4,-6.4],[2.6,-10],[-1.4,-5]],['osgeant',[4.6,-9.8],[-4.4,-10]],['mamie',[0,-1.2],[5.4,-4.4],[-5.4,-4.6]],['gamelle',[-4.8,1.4]]);};
// 208 : tout casser, sauf les vases
M[208]={lieu:41,L:[6.4,11.05],s:6,t:'nbnmnn',c:['*','objets','objet'],l:-1.2};
P[208]=()=>{z('boule',2,2.4);V(-2.8,-7,.2,[-3.2,2.4,'f']);H(.2,-6.4,-2.8);z('trou',5.2,-1,1);z('trou',-4.6,-8.4,1);pts(['osgeant',[-4.8,-2.2,1.57]],['mouton',[-4.4,-5.4],[3.4,-3]],['gamelle',[4.6,-7.6]],['reveil',[.6,-5.6]],['osgeant',[0,-9.6]],['mamie',[-1.4,-1.2],[2.4,-7.2]]);};
// 209 : la pelote, puis le grand saut jusqu'à la corde
M[209]={lieu:41,L:[6.6,11.05],s:2,t:'nn',l:2.4,lune:true};
P[209]=()=>{z('laine',2,6.8);an(['mouton','gamelle'],2.2,-.6,1.9,7);pts(['osgeant',[2.2,-.6]]);z('saut',-3.4,2.8);H(-4,-6.6,-1,);m(-1,-5.8,.35,3.6);lustre(3,-8,2.5,-4.8,-6.4);pts(['reveil',[3,-8]],['mouton',[1.6,-7.4],[4.4,-7.2],[2.2,-9.6]],['gamelle',[4.6,-9.2]],['mamie',[-3,-1.4],[5.6,-3.8],[-.2,-3.4],[-2.6,-9.4]],['osgeant',[-5,-9.4,.8]]);};
// 210 : elle décroche la Lune
M[210]={lieu:41,L:[6.8,11.85],s:4,t:'nbmn'};
P[210]=()=>{o('luneAssise',0,-6.2);boite(0,-6.2,6.6,6.4,{s:[0,2.4]});fi(0,-3,2.4,.35);lustre(-4.9,-8.6,1.7,5.4,-4.4);z('boule',-3.2,3.2);z('saut',4,3.6);co(4.8,-1.8,3,.3,[-4.8,-1.8]);pts(['reveil',[-2.2,-4.4],[2.2,-4.4],[2.2,-8.2]],['mouton',[-5.4,-7.8],[-4.6,-9.6],[-2.2,-8.4]],['osgeant',[5,-10.4],[-.6,-11]],['gamelle',[5,-7.6],[-5.2,-4],[-5.4,-.6]],['mamie',[-1.8,-1],[2.2,-.8],[-1.4,1.6],[5.6,1]]);};
return M;};
