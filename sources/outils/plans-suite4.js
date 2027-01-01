// NIVEAUX 211 À 260 : dix mondes pour rire, et toutes les mécaniques du jeu redistribuées (les anciennes oubliées reviennent : ressorts, caddies, portes, flaques, train, nuit). Chargé par plans.js.
// Chaque niveau est une petite situation (première ligne de commentaire) ; jamais deux fois la même combinaison de mécaniques.
module.exports=({P,M,boite,o,li,an,chem,pts,m,z,chat,C,G})=>{
const fi=(x,y,w,d)=>C().m.push([x,y,w,d,'f']),co=(x,y,w,d,...p)=>C().m.push([x,y,w,d,'c',...p]);
// mur percé, horizontal (H) ou vertical (V), de a à b, avec des passages [centre, largeur] ; un 3e élément 'f' bouche le passage avec un mur fissuré
const H=(y,a,b,...T)=>{let x=a;for(const [c,l,k] of T){if(c-l/2-x>.3)m((x+c-l/2)/2,y,c-l/2-x,.35);if(k)fi(c,y,l,.35);x=c+l/2;}if(b-x>.3)m((x+b)/2,y,b-x,.35);};
const V=(x,a,b,...T)=>{let y=a;for(const [c,l,k] of T){if(c-l/2-y>.3)m(x,(y+c-l/2)/2,.35,c-l/2-y);if(k)fi(x,c,.35,l);y=c+l/2;}if(b-y>.3)m(x,(y+b)/2,.35,b-y);};
const esc=(x0,y0,x1,y1,n,trous=[])=>{const a=(x1-x0)/n,b=(y1-y0)/n;for(let i=0;i<n;i++){const x=x0+a*i,y=y0+b*i,f=trous.includes(i);if(!f)m(x+a/2,y,Math.abs(a)+.35,.35);else fi(x+a/2,y,Math.abs(a)-.35,.35);m(x+a,y+b/2,.35,Math.abs(b)+(f?.35:0));}};   // mur en escalier, de biais
const lustre=(x,y,r,ax,ay)=>{z('lustre',x,y,r);o('attache',ax,ay);};
// ---------- 43 Chez le vétérinaire : Bidouchon en cage, baballes, terriers, flaques ----------
// 211 : Doudou est passée par là : une empreinte de patte grande comme la salle
M[211]={lieu:42,L:[6.2,10.45],s:2,t:'nn',l:1.6};
P[211]=()=>{an(['aquarium','balance','collerette','aquarium','collerette'],0,-2.4,1.7,5,{d:0});o('thermometre',0,-2.4);for(const [x,y,a] of [[-4.3,-4.4,'perroquet'],[-1.7,-7.6,'collerette'],[1.9,-7.8,'perroquet'],[4.5,-4.6,'collerette']]){o('puces',x,y);o(a,x-.9,y-1.2);o('balance',x+.8,y-1.3);}pts(['mamie',[-2.4,-4.6],[.1,-5.2],[2.7,-4.9],[-2.9,.7],[3.2,.5]]);};
// 212 : la salle d'attente a neuf poteaux ; chacun se cache derrière le sien
M[212]={lieu:42,L:[6.2,10.45],s:2,t:'nb',l:-1};
P[212]=()=>{for(const [x,y] of [[-3.7,1.4],[.1,2],[3.7,1.2],[-1.9,-1.8],[2,-1.9],[-3.8,-5],[.1,-5.2],[3.8,-5.2],[-1.9,-8]])m(x,y,1.1,1.1);o('seau',.1,-2.9);pts(['puces',[-3.8,-6.6],[.1,-6.8],[3.8,-6.9]],['perroquet',[-1.9,-3.4],[5.4,-3.2]],['aquarium',[2,-3.5],[2,-8.6]],['thermometre',[-1.9,-9.6]],['balance',[-5,-3.2],[4.9,-9.2]],['collerette',[-4.8,-9],[.1,.4],[3.7,-.3]],['mamie',[-3.8,-.4],[5.2,-.9],[-.1,-.9]]);};
// 213 : l'escalier de la clinique ; deux thermomètres dessous, deux dessus
M[213]={lieu:42,L:[6.4,10.85],s:6,t:'nnbnmn',c:['thermometre','thermomètres','thermomètre','tous les'],l:-1.6};
P[213]=()=>{esc(-3,2.4,6.4,-6,4);z('flaque',-4.6,-3.4);z('flaque',3.4,2.2);chat('cageChat',-1.6,-5.4,.4);pts(['thermometre',[.6,1.6,.5],[5.3,-2.2,1.2],[3.4,-6.9],[-.2,-9.3]],['mamie',[2.9,-1],[-3.2,-6.6],[.9,-4.4]],['perroquet',[-5,-9.4]],['collerette',[5.2,-9.6]],['aquarium',[-4.9,.6,1.57]]);};
// 214 : le bain antipuces a débordé ; Doudou part en glissade, autant viser la glissade
M[214]={lieu:42,L:[6.4,10.85],s:2,t:'mn',l:-3.4};
P[214]=()=>{z('flaque',-1.6,1.8);z('flaque',.4,-.8);z('flaque',2.4,-3.4);m(-2.4,-4,.35,7);m(4.6,.8,3.2,.35);pts(['puces',[4.3,-5.6],[2.2,-7.2],[4.8,-8]],['aquarium',[.2,-8.8],[5.2,-3.6,1.57]],['balance',[3.4,-9.8]],['thermometre',[-.6,-5.6,1.2]],['collerette',[1.2,-5.2],[-4.8,1]],['mamie',[-.8,-3],[3.6,-1.2],[.6,2.9]],['perroquet',[-4.8,-7.6],[-.6,-7.4]],['baignoire',[-4.4,-4.6,1.57]]);};
// 215 : un seul tir ; le bâtiment a la forme d'une croix de pharmacie, et on entre par le pied
M[215]={lieu:42,L:[6.4,11.05],s:1,t:'n',l:-3.2};
P[215]=()=>{V(-2.1,-2.2,1.6);H(-2.2,-6.4,-2.1);V(2.1,-2.2,1.6);H(-2.2,2.1,6.4);V(-2.1,-11.05,-6.2);H(-6.2,-6.4,-2.1);V(2.1,-11.05,-6.2);H(-6.2,2.1,6.4);pts(['puces',[0,-3.8],[-2.6,-4.2],[2.6,-4.2],[0,-6.6]],['aquarium',[-4.6,-3.2],[4.7,-5.2]],['perroquet',[-5.4,-4.9],[5.5,-3.3]],['thermometre',[0,-10.2]],['balance',[-1.1,-8.8],[1.2,-8.6]],['collerette',[-4,-5.3],[4,-3.1],[0,-8]],['mamie',[-3.6,-.6],[3.4,1],[.9,.2]],['cageChat',[5,-.9]]);};
// ---------- 44 Le salon de coiffure : les sèche-cheveux soufflent ----------
// 216 : la raie au milieu ; les deux souffles partent du centre, et tout le salon tient sur la raie
M[216]={lieu:43,L:[6.2,10.65],s:2,t:'nn',l:-3.6};
P[216]=()=>{z('vent',-3.15,-3,6,11,-11,0);z('vent',3.15,-3,6,11,11,0);pts(['laque',[.1,-.6],[-.2,-5.2],[.2,-9.4]],['bigoudis',[-.3,1],[.4,-3.6]],['perruque',[.3,-2.1],[-.6,-6.9]],['casqueChaud',[.3,-7.9]],['shampoing',[1.3,-5.8],[-1.4,-9.5]],['miroirCoiffe',[-4.9,-9.5,.7],[4.9,-9.5,-.7]],['mamie',[-4.6,-5],[4.7,-5.4],[3,-1],[-3.2,.3]]);};
// 217 : deux séchoirs face à face ; l'un emporte au fond, l'autre ramène par le milieu
M[217]={lieu:43,L:[6.2,10.65],s:3,t:'nnm',l:-4};
P[217]=()=>{z('vent',-4.3,-1.4,3.4,8,0,-15);z('vent',.1,-6.4,4,5.6,0,13);V(-2.3,-6.4,2);V(2.4,-10.65,1);H(1,-2.3,2.4);pts(['laque',[-.9,-1.6],[1.1,-3.4]],['perruque',[1.2,-.4],[-.9,-3.6]],['casqueChaud',[0,-5.2]],['shampoing',[1.5,-5.6],[-1.5,-6.4]],['bigoudis',[1.4,-8.6]],['miroirCoiffe',[-4.4,-9.8]],['mamie',[-5.4,-3.4],[3.8,-4],[4.9,-7],[4.4,.6]],['casqueChaud',[4.4,-9.4]]);};
// 218 : quatre perruques, et un paravent qui change d'avis
M[218]={lieu:43,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['perruque','perruques','perruque','toutes les'],l:1.4};
P[218]=()=>{z('vent',3,-3,6.8,3,13,0);m(-4.6,-4.6,3.6,.35);H(-7,-3,6.4,[-1.2,2.6],[3.6,2.6]);co(-1.2,-6.55,2.8,.3,[3.6,-6.55]);m(1.2,-8.95,.35,3.8);pts(['perruque',[-5,-6],[5.2,-4],[-1.2,-9.2],[3.8,-9.2]],['mamie',[-1.6,-2.8],[1.4,-4.6],[5.4,1]],['laque',[-5,-9.4]],['casqueChaud',[-4.6,.4]],['bigoudis',[2,.2]]);};
// 219 : le séchoir renvoie les saucisses à l'expéditeur ; une boule de pétanque, non
M[219]={lieu:43,L:[6.4,10.85],s:2,t:'nb',l:2.8};
P[219]=()=>{z('vent',0,-1.6,12.8,4,0,21);z('boule',.6,3.4);an(['perruque','bigoudis','shampoing'],-2.4,-7,1.5,6,{d:30});pts(['casqueChaud',[-2.4,-7]],['laque',[-.2,-4.6],[-4.6,-5.4]],['miroirCoiffe',[1.4,-8.4,.9],[-4.4,-9.8]],['mamie',[3,-4.6],[-3.4,1],[4.6,-.4],[2.6,-6.4]],['casqueChaud',[4.8,-9.2]],['perruque',[5,-6.6]]);};
// 220 : un seul tir ; la mise en plis : trois souffles, trois virages
M[220]={lieu:43,L:[6.4,11.05],s:1,t:'n',l:0};
P[220]=()=>{z('vent',0,3,12.8,2.8,17,0);z('vent',0,-.4,12.8,2.8,-22,0);z('vent',0,-3.8,12.8,2.8,20,0);chem('miroirCoiffe',[[4.9,-6.2],[2.4,-7],[-.2,-6.2],[-2.8,-7.2]],1.3);pts(['laque',[-4.6,-7.4],[-3.4,-9],[.6,-8.4]],['casqueChaud',[-5.2,-9.6],[2.6,-9.8]],['perruque',[-1.2,-9.6],[4.6,-8.4],[-4.9,-5.6]],['shampoing',[1.2,-9.9]],['bigoudis',[5.5,-9.9],[3.4,-8.6]],['mamie',[-4.6,.2],[4.8,-2.4],[1.4,-4.6],[-1,1.4]]);};
// ---------- 45 Dans le frigo de Mémé : ça glisse, et il fait noir quand la porte se ferme ----------
// 221 : le bac à glaçons : six cases, un seul chemin, et tout glisse
M[221]={lieu:44,L:[6.2,10.65],s:4,t:'nbnn',l:3};
P[221]=()=>{z('glace',0,-4.4,12.4,12.4);H(1.6,-6.2,6.2,[3.2,4]);H(-2.5,-6.2,6.2,[-4,3.4],[4,3.4]);H(-6.6,-6.2,6.2,[-2.8,3.4],[2.8,3.4]);V(0,-10.65,1.6,[-8.6,3],[-.5,2.6]);pts(['restes',[-4.4,-5.2],[1.5,-9.6],[-4.6,-.6]],['cornichons',[5,-9.4],[-4.8,-8],[-1.3,-3.6]],['lait',[-5.3,-4,1.57],[-1.2,.5]],['yaourts',[1.4,-3.6],[-2.9,.7]],['brocoli',[5.2,-5.4],[1.4,-1.6]],['restes',[4.6,-7.9]],['beurre',[-3.6,-9.6]],['mamie',[1.4,-5.4],[-1.4,-5.2]]);};
// 222 : quelqu'un a refermé la porte ; on suit les briques de lait dans le noir
M[222]={lieu:44,L:[6.2,10.65],s:2,t:'nn',l:-2.4,nuit:true};
P[222]=()=>{chem('lait',[[1.4,3.4],[3.4,.8],[3,-2.4],[.2,-4],[-3,-4.6],[-4.4,-7.4]],1.4);pts(['restes',[-3.6,-9]],['cornichons',[-1.6,-9.2],[-5.4,-9.2]],['yaourts',[1.6,-1.2],[4.9,-4]],['beurre',[2,-7]],['oeufs',[-1.4,-.6],[4.8,-8.8]],['brocoli',[-4.9,-.4],[.2,-7.8]],['mamie',[.4,-1.8],[-2.6,1.6],[5,2.4]]);};
// 223 : le frigo sourit ; il lui reste quelque chose entre les dents
M[223]={lieu:44,L:[6.4,10.85],s:5,t:'nnbnm',c:['restes','restes','reste','tous les'],l:1};
P[223]=()=>{pts(['restes',[-3,-7],[3,-7],[-4.6,-3],[4.6,-3]],['mamie',[0,-5.4],[-4.9,-5.4],[1.1,-1.9]],['oeufs',[-3.2,-8.9],[3.2,-8.9]]);an(['yaourts','cornichons','yaourts','lait'],0,-4,4.4,6,{d:118,f:242});z('glace',0,-7.2,12.4,6.6);};
// 224 : le bac à légumes a trois compartiments, et un couvercle qui n'en ferme qu'un
M[224]={lieu:44,L:[6.4,10.85],s:4,t:'nnbn',l:3};
P[224]=()=>{z('glace',-2.6,-3.6,7.6,13);V(1.5,-10.85,1,[-8.5,3],[-4.7,2.9],[-1,3]);H(1,1.5,6.4);H(-2.85,1.5,6.4);H(-6.55,1.5,6.4);co(1.1,-1,.3,3.2,[1.1,-4.7],[1.1,-8.5]);pts(['restes',[3.6,-1]],['brocoli',[5.3,-.2]],['cornichons',[5.2,-1.9]],['restes',[3.1,-4.7]],['lait',[5,-4]],['yaourts',[4.9,-5.6]],['restes',[3.2,-8.4]],['cornichons',[4.9,-7.6]],['beurre',[4.6,-9.8]],['mamie',[-.6,-2.9],[-.6,-6.5]],['oeufs',[-5.3,-5]],['yaourts',[-5,-9.8]],['lait',[-3.2,-9.4,1.2]]);};
// 225 : le canon à mayonnaise tire vers le bas, et le meilleur est caché derrière toi
M[225]={lieu:44,L:[6.4,11.05],s:2,t:'nb',l:2.2};
P[225]=()=>{z('canon',-4,-2.4,3.1416);V(-1.5,1.8,11.05);pts(['restes',[-4.2,3.6],[-3.2,5.8],[-4.8,7.8]],['cornichons',[-5.5,5.4],[-2.6,8.4],[-2.5,3.8]],['lait',[-5.4,9.8],[-3.2,10]],['yaourts',[-5.6,3.2],[-3.4,7.4]],['beurre',[3.6,-9.6]],['oeufs',[.6,-9.4]],['brocoli',[5.3,-5.4],[1.6,-3]],['mamie',[-2.2,-4.2],[3.4,-5.6],[.2,-1.2],[4.8,-.4]]);};
// ---------- 46 Le bureau : chaises à roulettes, photocopies et paperasse ----------
// 226 : la courbe des ventes : quatre colonnes de plus en plus hautes, trois chaises pour y monter
M[226]={lieu:45,L:[6.2,10.65],s:2,t:'nn',l:-3.4};
P[226]=()=>{V(-3.1,-10.65,-7.6);V(0,-10.65,-4.4);V(3.1,-10.65,-1);pts(['chaiseRoule',[-1.5,-3.6],[1.5,-.2],[4.7,1.6]],['cafetiere',[-1.6,-7.4],[1.6,-5.4],[4.7,-3.6],[4.5,-7.4]],['photocopieuse',[1.5,-9.7],[4.7,-9.7]],['dossiers',[-1.6,-9.3],[1,-7.4],[5.4,-5.6]],['classeur',[-4.6,-9.6]],['posteTravail',[4.3,-5.5]],['mamie',[-4.6,-7.2],[-4.4,-1.4],[2,2.6],[-1.4,-.8]]);};
// 227 : le tapis de course : toute la pièce recule, il faut y aller franchement
M[227]={lieu:45,L:[6.4,10.85],s:3,t:'nnm',l:2.4};
P[227]=()=>{z('tapis',0,-4.2,12.4,12.6,0,4.6);pts(['cafetiere',[-4.6,-7.6],[.4,-8.4],[4.4,-6.2]],['dossiers',[-3.3,-6.4],[-1.1,-9.2],[2.6,-5.2],[5.4,-4.6]],['posteTravail',[-5,-9.6],[2.2,-9.6]],['photocopieuse',[5,-9.5]],['classeur',[-2.2,-4.2,.6],[1.2,-6.3,-.5]],['chaiseRoule',[-.4,-2]],['mamie',[-4.4,-2.6],[2.4,-1.2],[-1.2,-6.6],[5,.4]]);};
// 228 : la réunion de neuf heures ; elle sera courte
M[228]={lieu:45,L:[6.4,10.85],s:5,t:'nbnmn',c:['*','objets','objet'],l:-2};
P[228]=()=>{m(3.4,-1.4,.35,3.6);m(-3.6,-6.6,3.2,.35);z('trou',5,1.8,1);z('trou',-4.9,-9.2,1);pts(['posteTravail',[.4,-4.8]],['chaiseRoule',[0,-2.2]],['cafetiere',[4.7,-4.6]],['dossiers',[-4.8,-5.4],[-2.6,-8.4]],['photocopieuse',[3.6,-9.4]],['mamie',[-1.8,-6],[1.8,-7.4]]);};
// 229 : l'open space ; quatre coins de bureau, deux pleins de café, deux pleins de Mémé
M[229]={lieu:45,L:[6.4,10.85],s:3,t:'nnm',l:3.4,p:-1};
P[229]=()=>{m(-2.6,-1.4,.35,3.6);m(-2.6,-1.4,3.6,.35);m(2.6,-6.2,.35,3.6);m(2.6,-6.2,3.6,.35);pts(['cafetiere',[-3.6,-2.6],[3.6,-7.4],[1.5,-5]],['dossiers',[-4.5,-2.5],[-3.6,-3.6],[4.6,-7.4]],['posteTravail',[-4.7,-4.8],[4.9,-9.4]],['photocopieuse',[3.4,-8.8]],['classeur',[.3,-4.2,.8]],['mamie',[-1.4,-.2],[3.8,-4.9],[-4,.2]],['dossiers',[1.4,-9.8],[-1.4,-7.4]],['photocopieuse',[-4.6,-8.6]]);};
// 230 : un seul tir ; où est passé ce dossier ? la réponse est dans le point
M[230]={lieu:45,L:[6.4,11.05],s:1,t:'n',l:-2.6};
P[230]=()=>{chem('classeur',[[-3.2,-5],[-3.4,-7.4],[-1.4,-9.6],[1.8,-9.6],[3.8,-7.4],[3,-4.8],[.4,-3.8],[0,-1.4]],1.4);pts(['cafetiere',[0,1.2]],['photocopieuse',[.2,-7.2]],['posteTravail',[1.4,-5.8]],['dossiers',[-1.3,-5.8],[5.5,-9.4],[-5.4,-9.6],[5.3,-3.6]],['photocopieuse',[-5,-2.4]],['mamie',[-1.9,2],[1.9,1.6],[-2.2,-2.6],[4.6,-1.2]]);};
// ---------- 47 Le bowling : la boule, la vraie, et un flipper ----------
// 231 : la piste est couchée ; il faut lancer par la bande et prendre la boule de travers
M[231]={lieu:46,L:[6.4,10.85],s:3,t:'nnm',l:-1.4};
P[231]=()=>{H(-5.4,-6.4,1.4);z('boule',3.2,-6.9);for(let i=0;i<4;i++)for(let j=0;j<=i;j++)o('quille',-1.4-i*.95,-8+(j-i/2)*1.1);pts(['jukebox',[-5.5,-10]],['sodas',[1.2,-9.8],[-3.4,-3.9],[4.9,.6]],['nachos',[2.6,-10],[-5.2,-3.4]],['flipper',[-5.3,.2]],['chaussures',[-.6,-4.2]],['sodas',[-4.9,-7.4]],['mamie',[1.2,-3.2],[-2.6,-.4],[2.6,1.8]]);};
// 232 : le spare impossible : une famille de quilles dans chaque coin, deux boules, et Mémé au milieu
M[232]={lieu:46,L:[6.4,10.85],s:3,t:'nnb',l:.8};
P[232]=()=>{z('boule',-2.8,4.2);z('boule',3.4,-4.4);for(const [x,y] of [[-4.9,-9.2],[4.9,-9.2],[-5,1.6],[5.2,2]])pts(['quille',[x-.5,y],[x+.5,y-.3],[x,y+.9]]);an(['mamie'],0,-3.4,2,4,{d:0});pts(['jukebox',[0,-3.4]],['sodas',[-3.4,-8.6],[3.3,-8.7],[-5.3,-.4]],['nachos',[0,-9.6],[-5.4,-4.8]],['flipper',[5.3,-5.6]],['chaussures',[-2.6,-6.4,.8]]);};
// 233 : cache-cache : chaque quille a trouvé un meuble, aucune n'a pensé à rentrer la tête
M[233]={lieu:46,L:[6.4,10.85],s:5,t:'nnmnb',c:['quille','quilles','quille','toutes les'],l:-3};
P[233]=()=>{z('boule',-.2,3.2);pts(['jukebox',[-4,-1.4],[3.6,-6.6]],['flipper',[.4,-2.2],[-3,-6.4]],['chaussures',[4.8,-1.6],[0,-8.2]],['quille',[-4.2,-2.9],[3.7,-8.1],[.5,-4.3],[-3.3,-8.4],[5,-2.7],[0,-9.4]],['mamie',[-1.8,-4.4],[2.4,-3.6],[-1.8,1]],['sodas',[5.5,-9.9]]);};
// 234 : le flipper : on lance par le couloir de droite, et l'entonnoir ramène tout en bas
M[234]={lieu:46,L:[6.4,10.85],s:4,t:'nmnm',l:4.7,p:-1};
P[234]=()=>{V(3.2,-.4,10.85);esc(-6.4,-.4,-1.9,3.4,2);esc(3.2,1,.8,3.4,1);pts(['ressort',[5.1,-9.3],[-2.4,-4.6],[1,-5.4],[-.7,-2.2],[-4.6,-7.4]],['quille',[-.7,-4.2],[-3.6,-5.8],[2.6,-7],[-1,-7.4]],['flipper',[-5.3,-3.2],[2.2,-2]],['jukebox',[-1.4,-10]],['nachos',[1.6,-9.8],[-3.2,-1.2]],['sodas',[-5.2,-9.9],[2.7,-3.9],[-2.8,-8.6]],['mamie',[.7,.6],[5.1,-4.6]]);};
// 235 : un seul tir ; canon, boule, et la boule à facettes tombe sur la piste
M[235]={lieu:46,L:[6.6,11.05],s:1,t:'n',l:3.8,p:-1};
P[235]=()=>{z('canon',-4.8,3,.92);z('boule',-1.2,.3);lustre(-2.4,-6.6,2.9,3.7,-3.5);m(1.4,3.2,.35,3.6);an('quille',-2.4,-6.6,1.9,9);an('quille',-2.4,-6.6,.8,3);pts(['jukebox',[-2.3,-9.9]],['flipper',[5.6,-5]],['chaussures',[1.6,-1.7,.9]],['sodas',[1.8,-6.8],[4.4,-7.4]],['nachos',[3.4,-9],[5.3,-9.6]],['mamie',[-3.8,-1.4],[.9,-3.9],[4.4,.2],[-5.4,-4]]);};
// ---------- 48 La piscine : plongeoirs, grand bain et courant ----------
// 236 : le petit bain est fermé ; trois plongeoirs, mais celui d'en face saute trop loin
M[236]={lieu:47,L:[6.4,10.65],s:2,t:'nn',l:1};
P[236]=()=>{boite(0,-3,5.6,5,{});z('saut',0,2.6);z('saut',-4.8,-3);z('saut',4.8,-4.6);pts(['chlore',[0,-3],[1.6,-1.8]],['bouee',[-1.6,-1.8],[1.5,-4.4],[-.1,-4.7]],['bonnets',[-1.7,-4],[.3,-1.4]],['frites',[1.9,-3.2],[-2,-2.9]],['mamie',[0,-6.9],[1.3,-7.6],[-1.3,-7.8],[-2.8,1]],['casiers',[4.4,-9.6],[-4.6,-9.4]],['bouee',[5,1.6]]);};
// 237 : quelqu'un a retiré la bonde ; tout tourne
M[237]={lieu:47,L:[6.4,10.85],s:3,t:'nnb',l:-3.2};
P[237]=()=>{z('vent',-.9,.4,8.6,2.8,15,0);z('vent',4.9,-3.2,2.9,10,0,-15);z('vent',.9,-8.8,5.2,2.8,-15,0);z('vent',-4.9,-5.6,2.9,10,0,15);o('chlore',0,-4.2);an(['bouee','frites','bonnets'],0,-4.2,1.9,6,{d:20});pts(['casiers',[-3.4,-9.9],[3.5,-9.9]],['chlore',[5.2,-9.5]],['canards',[-5.3,-9.9],[5.4,2.6]],['bouee',[-5.2,1.9]],['mamie',[-2.6,-1.9],[2.7,-1.8],[2.6,-6.6],[-2.7,-6.7]]);};
// 238 : quatre bouées, chacune dans son bassin
M[238]={lieu:47,L:[6.4,10.85],s:5,t:'nnbnm',c:['bouee','bouées','bouée','toutes les'],l:2.2};
P[238]=()=>{z('eau',-3.8,-3.8,5,3.6);z('eau',3.6,-8,5.4,3.6);z('saut',4.6,1.6);H(-.6,2.6,6.4);V(2.6,-4,-.6);H(-4,2.6,6.4);V(-1.4,-6.2,-2.4);m(-4.2,-6.2,4.4,.35);pts(['bouee',[-4.9,-4.6],[4.6,-2.4],[4.8,-8.4],[-2.6,-8.8]],['mamie',[0,-1.2],[1.4,-5.6],[-5,-8.6]],['chlore',[.8,-9.4]],['frites',[-5,.6]],['casiers',[-1.6,1.6,.4]]);};
// 239 : maman canard traverse avec ses petits ; le boudin d'abord
M[239]={lieu:47,L:[6.4,10.85],s:4,t:'bnnb',l:-2.6};
P[239]=()=>{z('eau',0,-5,12.8,7.4);o('canardGeant',-3.6,-5.6);pts(['canards',[-1,-4.6],[1,-3.9],[3,-4.3],[4.9,-5.4]],['chlore',[-5.5,-8],[2,-6.2]],['bouee',[-1.2,-7.4],[3.8,-7.4],[-5.4,-3]],['frites',[.4,-9.7],[-3.2,-9.6]],['casiers',[4.6,-10]],['bonnets',[5.4,-2.6],[-2,-3]],['mamie',[-3.4,-.2],[1.6,-.6],[5,.2]]);};
// 240 : un seul tir ; la saucisse plonge par-dessus le grand escalier, Doudou est déjà du bon côté
M[240]={lieu:47,L:[6.4,11.05],s:1,t:'n',l:-1.4,p:-1};
P[240]=()=>{esc(-6.4,-1.2,1.4,11.05,3);z('saut',-2.9,4.4);z('boule',1.4,-.6);chem('casiers',[[5,-.6],[5,-4.2],[3.4,-7],[.4,-8.4]],1.5);pts(['bouee',[-4.6,-7.2],[1.2,2.2],[-3.6,-3.2],[4.2,2.6]],['chlore',[2.6,-3.4],[-2.4,-8.6],[-.6,-5]],['bonnets',[5.4,-9.4],[.3,-2.6]],['frites',[-5.3,-9.6],[2.9,1.2]],['mamie',[-1.8,-1.6],[-5.4,-5]],['canards',[2.6,-10]]);};
// ---------- 49 Le commissariat : cellule, tunnels et portes ----------
// 241 : deux rangées de cellules ; une fissure, une porte, une grille qui change d'avis
M[241]={lieu:48,L:[6.4,10.85],s:4,t:'nmnm',l:0};
P[241]=()=>{V(-2.3,-9,1.2,[-6.4,3],[-1.3,3,'f']);V(2.3,-9,1.2,[-6.4,3],[-5.5,3],[-1.3,3]);H(-3.8,-6.4,-2.3);H(-3.8,2.3,6.4);H(1.2,-6.4,-2.3);H(1.2,2.3,6.4);H(-9,-6.4,-2.3);H(-9,2.3,6.4);pts(['extincteur',[-4,-1.4],[4.2,-6],[-4.4,-6.8]],['donuts',[-5.3,-.2],[5.4,-7.9],[4.9,-.3]],['gyrophare',[-5.3,-2.7],[3.9,-2.7]],['machineEcrire',[-5,-5.2],[4.9,-4.8]],['motoFlic',[5,-1.6]],['avisRecherche',[0,-10.1]],['extincteur',[.3,-5.2]],['donuts',[-.6,-9.8]],['motoFlic',[-.7,-2.2]],['mamie',[1.1,-7.9]]);};
// 242 : le bonneteau : trois trous, trois sorties ; il est où, le donut ?
M[242]={lieu:48,L:[6.4,10.85],s:3,t:'nbn',l:0};
P[242]=()=>{z('trou',-3.4,2.4,1);z('trou',0,2.9,2);z('trou',3.4,2.4,3);z('trou',3.9,-7.8,1);z('trou',-4.1,-4.6,2);z('trou',-.2,-8.6,3);pts(['mamie',[-4.4,-1],[0,-.6],[4.6,-1]],['extincteur',[5,-9.2],[3.2,-5.7],[5.2,-5.2]],['donuts',[2.3,-9.4],[4.4,-3.4],[1.9,-4]],['motoFlic',[5.6,-7.2]],['machineEcrire',[1.7,-7.2]],['gyrophare',[-2.3,-5],[-4.9,-9.6]],['donuts',[2,-1.6],[-2.4,-2.2]],['avisRecherche',[-2.9,-7.4,.6]]);};
// 243 : quatre boîtes de donuts, et pas un policier qui veuille partager
M[243]={lieu:48,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['donuts','boîtes de donuts','boîte de donuts','toutes les'],l:-3};
P[243]=()=>{boite(4.6,-2.6,3.6,3.2,{n:[0,2.4]});z('trou',-5.1,-.6,1);z('trou',0,-9.6,1);H(-7.8,-2.2,2.4);V(-2.2,-10.85,-7.8);V(-3,-5.6,-2.4);o('porte',-4.75,-2.4);pts(['donuts',[4.6,-3],[1.6,-9.7],[-4.8,-4.6],[5,-8.6]],['machineEcrire',[-.2,-5.2]],['mamie',[-4.6,-8.2]],['motoFlic',[-.4,1,1.2]],['gyrophare',[4.8,1.6]],['extincteur',[-5.4,-9.9]]);};
// 244 : trois cellules, trois portes ; derrière l'une, la corde du lustre de la salle des coffres
M[244]={lieu:48,L:[6.4,10.85],s:3,t:'nnn',l:0};
P[244]=()=>{H(-1.2,-6.4,2.2,[-4.5,1.8],[-.9,1.8]);V(-2.7,-5.6,-1.2);V(.9,-5.6,-1.2);H(-5.6,-6.4,.9);o('porte',-4.5,-1.2);o('porte',-.9,-1.2);lustre(-3.4,-8.4,2.3,-.9,-3.8);z('lustre',3.9,-6.8,2);o('attache',-4.6,-3.8);pts(['machineEcrire',[-3.4,-8.4]],['avisRecherche',[-4.9,-7.4],[-1.6,-9.8]],['donuts',[-2,-7.4],[-4.9,-9.6]],['motoFlic',[-3.3,-9.9,1.57]],['mamie',[3.4,-6],[4.8,-7],[3.4,-7.9],[2.6,-2.8]],['gyrophare',[-1.9,-4.9],[.2,-4.9]],['donuts',[5,-.4]],['machineEcrire',[4.6,-10]]);};
// 245 : un seul tir ; cette fois c'est la saucisse qui est en cellule, et Doudou qui attend dehors
M[245]={lieu:48,L:[6.6,11.05],s:1,t:'n',l:0};
P[245]=()=>{V(-3.5,4,11.05,[7.2,2.6]);V(3.5,4,11.05);H(4,-3.5,3.5,[-2,2.3]);chem('extincteur',[[-4.9,.8],[-4.8,-3.4],[-1.6,-6],[2.2,-5.4]],2.5);pts(['donuts',[-3,-1.6],[.4,-7.6],[4,-6.8],[-5.3,3.6]],['motoFlic',[-5.2,-7.4],[3.4,-3.6]],['machineEcrire',[-2.9,-9.4],[2.4,-9.2]],['avisRecherche',[5,-9.4,-.5]],['gyrophare',[-.4,-3.9],[5.2,-4.6]],['mamie',[-1.9,1],[1.2,-.6],[4.7,1],[-3.1,-4.4]]);};
// ---------- 50 La préhistoire : menhirs, rochers et laine de mammouth ----------
// 246 : le cercle de pierres tenait debout depuis cinq mille ans
M[246]={lieu:49,L:[6.2,10.65],s:2,t:'nn',l:3.2,p:-1};
P[246]=()=>{an('menhir',-1,-3.4,3.1,10,{d:118,f:405,a:'r'});pts(['volcan',[-1,-3.4]],['oeufDino',[-1.9,-1.9],[.5,-4.4]],['grosOs',[-2.5,-4.2],[.4,-2.3]],['fresque',[4.6,-8.6,-.6],[-4.4,-9.4,.5]],['mamie',[4.4,-4.6],[-.4,1.8],[-5.2,-.4],[3.4,-.6]],['massues',[-5.2,-7],[1.8,-9]]);};
// 247 : la rivière descend en escalier ; la grotte est bouchée, et le rocher a un cousin
M[247]={lieu:49,L:[6.2,10.65],s:3,t:'nnb',l:-2};
P[247]=()=>{z('eau',-4.7,-3.2,3,2.4);z('eau',-1.7,-1.2,3,2.4);z('eau',1.3,.8,3,2.4);z('eau',4.5,2.8,3.4,2.4);esc(-2.6,-10.65,6.2,-3,3,[1]);z('boule',-.2,1.6);pts(['volcan',[2.6,-7.2],[4.7,-5]],['oeufDino',[3.9,-8.8],[1.5,-9.4],[5.3,-7]],['fresque',[5.1,-9.9]],['grosOs',[3.2,-9.9],[4,-6.6],[-5.3,-.6]],['menhir',[-4.4,-8.8,.5],[-3.4,-5.6]],['massues',[-5.4,-6.2]],['mamie',[-1.2,-5],[2.2,-2.6],[-3.2,.9],[5.1,.4]]);};
// 248 : quatre nids ; les parents ne sont pas loin, mais ils sont en vase
M[248]={lieu:49,L:[6.4,10.85],s:6,t:'nnbnmn',c:['oeufDino','œufs','œuf','tous les'],l:-.6};
P[248]=()=>{z('boule',-4,1.8);V(-2.4,-5,-.8);V(3,-4.2,0);H(0,3,6.4);z('canon',4.8,2.6,-.72);H(-7,-1,3.2);V(3.2,-9,-7);pts(['oeufDino',[-5,-6.8],[4.8,-1.6],[1.2,-8.6],[-3.9,-2.6]],['mamie',[-4.4,-4.6],[.6,-3],[5,-6.2]],['volcan',[-2.8,-9.2]],['menhir',[5,-9.4]],['grosOs',[.8,1.2]]);};
// 249 : le mammouth s'est assis juste devant ; sa pelote a roulé derrière lui
M[249]={lieu:49,L:[6.4,10.85],s:4,t:'nbmn',l:0};
P[249]=()=>{o('mammouth',0,2.2);z('laine',0,-1.8,1);an(['grosOs','oeufDino','massues'],0,-5.6,2.1,6,{d:0});pts(['volcan',[0,-5.6],[-5,-7.6]],['fresque',[-3.2,-9.9,.3],[3.4,-9.9,-.3]],['menhir',[5.2,-5.2],[-4.9,-3.6]],['oeufDino',[5.1,-8.4],[-5.5,-9.6]],['mamie',[-3.4,.2],[3.5,.4],[2.9,-3.2],[-2.9,-3.4]]);};
// 250 : un seul tir ; quatre volcans dans les quatre coins, une croix de glace au milieu
M[250]={lieu:49,L:[6.4,11.05],s:1,t:'m',l:-3.8};
P[250]=()=>{z('glace',0,-3.6,2.8,13.6);z('glace',0,-3.7,12.8,2.8);for(const s of [-1,1])for(const y of [-.2,-7.2])o('volcan',s*4,y);chem('menhir',[[-4,-2],[-4,-5.2]],1.5);chem('menhir',[[-2.2,-7.4],[1.8,-7.4]],1.35);pts(['oeufDino',[5.5,-1.2],[-5.5,-8.4],[2.7,-8.9]],['grosOs',[2.6,.9],[-5.4,1.2],[5.4,-5.8]],['fresque',[5,-9.8],[-3.4,-9.9]],['massues',[0,-9.8]],['mamie',[0,-3.6],[-2.3,1.9],[2.2,-1.7],[4.2,-3.7]]);};
// ---------- 51 Le magasin de porcelaine : on avait dit pas de chien ----------
// 251 : la partie de dames : une case sur deux est à Mémé
M[251]={lieu:50,L:[6.4,10.85],s:4,t:'nmnm',l:-3.6};
P[251]=()=>{const T=['theiere','samovar','soupiere','chatChance','samovar','cygne','theiere','samovar'];let k=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const x=-4.8+i*3.2,y=-.2-j*3.1;(i+j)%2?(j==1&&i==2?o('soupiere',x,y):j%3?o('mamie',x,y):(i<2?o('mamie',x,y):o('cygne',x,y))):o(T[k++],x,y);}o('soupiere',.3,1.8);o('vaisselle',-3,2.6);o('vaisselle',3.4,2.2,.5);};
// 252 : les buffets tombent en file indienne ; par un bout, sur les théières ; par l'autre, sur Mémé
M[252]={lieu:50,L:[6.2,10.65],s:2,t:'nb',l:3.6,p:-1};
P[252]=()=>{chem('vaisselle',[[3.8,-3.4],[1.4,-5.2],[-1.6,-5.4],[-3.8,-3.4]],1.5);m(3,-1.2,2.6,.35);pts(['mamie',[4.7,-4.6],[5.1,-6],[3.6,-6.6],[-.6,-1.6],[.8,-3]],['samovar',[-4.8,-1.6]],['theiere',[-5.3,-3.2],[-3.4,-.4]],['cygne',[-4.9,.2],[-.2,-7.2]],['chatChance',[-2.2,-8.2],[1.8,-9]],['soupiere',[-4.8,-6.8],[4.9,-9.2]],['samovar',[-.2,-9.2]]);};
// 253 : quatre chats porte-bonheur ; chacun a choisi son garde du corps
M[253]={lieu:50,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['chatChance','chats porte-bonheur','chat porte-bonheur','tous les'],l:1.8};
P[253]=()=>{m(-3.9,-2,.35,3);H(-3.5,-6.4,-3.9);H(-6.2,1.8,6.4,[4.9,2.4]);V(1.8,-9.6,-6.2);z('tapis',-1.2,-7.8,4.6,2.2,-5,0);pts(['chatChance',[-5.2,-2.2],[3.4,-8],[5.2,-.6],[-4.9,-8]],['mamie',[-5.2,-.4],[3.6,-.6],[2.6,-4.4]],['theiere',[.2,-2.6]],['vaisselle',[-.6,-10.2]],['samovar',[5.2,-9.9]]);};
// 254 : le manège : tout est rangé autour du comptoir, et le comptoir ne bouge pas
M[254]={lieu:50,L:[6.4,11.05],s:5,t:'nbnnm',c:['*','objets','objet'],l:-3};
P[254]=()=>{m(0,-4,3.8,3.8);an(['theiere','chatChance','samovar','cygne','vaisselle','soupiere','theiere'],0,-4,4.6,7,{d:20,f:371.4});z('saut',0,2);o('mamie',-4.6,1.2);o('mamie',2.2,-.6);};
// 255 : l'éléphant est resté coincé dans la porte ; tout le magasin est derrière lui
M[255]={lieu:50,L:[6.6,11.05],s:3,t:'bmm',l:-1.6};
P[255]=()=>{H(-2,-6.6,6.6,[-3,3.5],[5,3.1]);o('elephant',-3,-2);m(3.3,-4.4,.35,4.8);H(-4.4,3.3,4.6);pts(['samovar',[-3,-5],[1,-6.4],[-1.4,-8.8]],['theiere',[-4.7,-4.4],[-1,-4.4],[1.6,-3.8]],['cygne',[-4.9,-7],[.6,-9.4]],['soupiere',[-3.2,-7.2],[2.6,-8.4]],['chatChance',[4.8,-9.8],[-5.5,-9.8]],['vaisselle',[-3,-10.2],[5.6,-6.6,1.57]],['mamie',[5,-3.4],[-.3,0],[3.2,.6],[-5.5,.6]]);};
// ---------- 52 L'anniversaire de Doudou : tout le monde est invité ----------
// 256 : le gâteau a la forme d'un os ; quelqu'un souffle les bougies, un peu fort
M[256]={lieu:51,L:[6.4,10.85],s:2,t:'nn',l:3.2,p:-1};
P[256]=()=>{z('vent',0,1,12.8,3.4,-14,0);{for(let i=0;i<4;i++){o('bougie',-2.1+i*1.4,-5.3);o('bougie',-2.1+i*1.4,-2.9);}for(const s of [-1,1])for(const q of [-1,1]){o('bougie',s*3.3,-4.1+q*2.5);o('ballons',s*4.5,-4.1+q*1.9);}pts(['gateauOs',[-3.5,-4.1],[3.5,-4.1],[0,-4.1]],['cotillons',[-1.7,-4.1],[1.7,-4.1]]);G(24,0,-4.1);}pts(['cadeaux',[-4.9,-9.6]],['pizza',[5,-9.4]],['chapeauxFete',[0,-9.6]],['mamie',[-.8,-.2],[-5.3,-2.6],[2,-8.3],[4.8,1.4]]);};
// 257 : les chaises musicales ; le petit train garde l'entrée, et personne ne l'a invité
M[257]={lieu:51,L:[6.6,11.05],s:3,t:'nnb',l:-3};
P[257]=()=>{C().tr=[.8,1.2,3.6];for(let i=0;i<5;i++)o(i?'wagon':'loco',.8,1.2,i*.42);an('chaiseRoule',-.4,-6.2,2.7,7,{d:10,f:318});pts(['sono',[-.4,-6.2]],['cotillons',[-.4,-8],[1.4,-5.6],[-2,-5.4]],['gateauOs',[-4.9,-9.5]],['pizza',[5.3,-9.4]],['ballons',[4.6,-6.4],[-5,-5]],['cadeaux',[3.3,-9.8],[5.5,-3.8]],['chapeauxFete',[.8,1.2]],['mamie',[2.4,2.2],[-.6,0],[-4.9,-1.8],[3.9,-4.6]]);o('seau',-.4,-4.4);};
// 258 : trois gâteaux : un derrière toi, un derrière Bidouchon, un derrière le paravent
M[258]={lieu:51,L:[6.4,10.85],s:5,t:'nnmnb',c:['gateauOs','gâteaux','gâteau','tous les'],l:.6};
P[258]=()=>{V(-2.5,3.2,10.85);co(0,-5.6,3.2,.3,[4.8,-5.6]);V(-2.6,-9,-5.4);chat('jukebox',4.6,-1.6,-1.57);pts(['gateauOs',[-4.6,7.2],[0,-8],[5.3,-3.6]],['mamie',[-4.4,1.2],[2.2,-1.6],[-4.9,-7.6]],['ballons',[-3.4,-2.6],[-5.3,4.4]],['cotillons',[1.7,-9.8]],['cadeaux',[5.2,-9.6]],['pizza',[-5,-10]]);};
// 259 : la corde du lustre est murée dans la cabine téléphonique, et le sol est plein de limonade
M[259]={lieu:51,L:[6.6,11.05],s:3,t:'nbn',l:-.8};
P[259]=()=>{H(-.4,-3.9,.3,[-1.8,2.6,'f']);H(-4.4,-3.9,.3);V(-3.9,-4.4,-.4);V(.3,-4.4,-.4);lustre(3.3,-7.6,2.6,-1.8,-2.9);z('flaque',-1.8,2.2);z('flaque',2.4,-1.4);an(['gateauOs','ballons','pizza','cotillons'],3.3,-7.6,1.7,6,{d:20});o('cotillons',3.3,-7.6);pts(['cadeaux',[-5.2,-9.8],[-2.4,-9.9]],['chapeauxFete',[-5.3,-3.4],[5.6,-3]],['sono',[-4.9,-7]],['pizza',[-2.2,-7]],['mamie',[-4.4,1.4],[.9,1.2],[4.2,-3.6],[-.2,-6.2]]);};
// 260 : la piñata a la tête de Bidouchon ; quatre ailes de moulin, une mécanique par aile
M[260]={lieu:51,L:[6.6,11.05],s:4,t:'nbmn',l:0};
P[260]=()=>{V(-2.3,-11.05,-6.4);H(-6.4,2.3,6.6);V(2.3,-1.8,3);H(-1.8,-6.6,-2.3,[-4.4,2.6,'f']);o('pinata',0,-4.1);lustre(4.2,-8.9,1.9,5.4,-3.6);z('canon',4.9,2.4,-.35);z('saut',-4.3,2.4);z('boule',.2,3.2);z('trou',-5.6,.2,1);z('trou',.2,-9.6,1);chat('jukebox',5.6,-.6,1.57);pts(['gateauOs',[4,-9.8],[-4.4,-4]],['cotillons',[4.3,-8.2],[-5.4,-6.4],[-1,-8.4]],['ballons',[5.5,-9.4],[-3.5,-8.6],[3.3,-4.4]],['pizza',[3,-8]],['cadeaux',[-5.5,-9.9],[1.4,-8]],['chapeauxFete',[-3.5,-5.8],[-1.2,-.6]],['mamie',[-1.9,.9],[3.7,-.4],[-3.6,-.3],[-5.6,-3.6]]);};
return M;};
