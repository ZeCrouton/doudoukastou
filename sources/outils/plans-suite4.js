// NIVEAUX 211 À 260 : dix mondes pour rire, et toutes les mécaniques du jeu redistribuées (les anciennes oubliées reviennent : ressorts, caddies, portes, flaques, train, nuit). Chargé par plans.js.
// Chaque niveau est une petite situation (première ligne de commentaire) ; jamais deux fois la même combinaison de mécaniques.
module.exports=({P,M,boite,o,li,an,chem,pts,m,z,chat,C})=>{
const fi=(x,y,w,d)=>C().m.push([x,y,w,d,'f']),co=(x,y,w,d,...p)=>C().m.push([x,y,w,d,'c',...p]);
// mur percé, horizontal (H) ou vertical (V), de a à b, avec des passages [centre, largeur] ; un 3e élément 'f' bouche le passage avec un mur fissuré
const H=(y,a,b,...T)=>{let x=a;for(const [c,l,k] of T){if(c-l/2-x>.3)m((x+c-l/2)/2,y,c-l/2-x,.35);if(k)fi(c,y,l,.35);x=c+l/2;}if(b-x>.3)m((x+b)/2,y,b-x,.35);};
const V=(x,a,b,...T)=>{let y=a;for(const [c,l,k] of T){if(c-l/2-y>.3)m(x,(y+c-l/2)/2,.35,c-l/2-y);if(k)fi(x,c,.35,l);y=c+l/2;}if(b-y>.3)m(x,(y+b)/2,.35,b-y);};
const lustre=(x,y,r,ax,ay)=>{z('lustre',x,y,r);o('attache',ax,ay);};
// ---------- 43 Chez le vétérinaire : Bidouchon en cage, baballes, terriers, flaques ----------
// 211 : tout le monde fait la queue dans le couloir, Bidouchon compris ; le cabinet du docteur est au bout
M[211]={lieu:42,L:[6.2,10.45],s:2,t:'nn',l:1.6};
P[211]=()=>{V(-2.4,-4.4,3.4);H(-4.4,-2.4,6.2,[4.6,2.2]);chat('cageChat',-4.4,-3.6);pts(['collerette',[-4.6,.9],[-4,-.6]],['perroquet',[-4.8,-2]],['aquarium',[-4.6,-8.8,.3]],['puces',[-2,-6.6],[.4,-7.4],[2.8,-6.8]],['balance',[-1.4,-9.2],[4.6,-8.8]],['thermometre',[1.6,-9.4]],['mamie',[0,-1.2],[2.2,-2.8],[4.8,.4]],['collerette',[4.9,-6.6]],['perroquet',[-5.3,-6.4]]);};
// 212 : les baballes du docteur sont posées juste derrière la porte ; il y a une entrée de service
M[212]={lieu:42,L:[6.2,10.45],s:2,t:'nb',l:-1};
P[212]=()=>{H(-1.4,-6.2,6.2,[0,2.4]);o('seau',0,-3.4);z('trou',4.9,2.2,1);z('trou',-4.4,-4,1);m(-2.2,-4.6,.35,6);pts(['puces',[-4.4,-6.6],[-2.6,-8.8],[.2,-8.2]],['aquarium',[-4.9,-9]],['balance',[2.4,-9]],['thermometre',[3.6,-6.6,.5]],['collerette',[-5.4,-5.6],[4.8,-8.6]],['perroquet',[-1,-9.8],[1.6,-6.2]],['mamie',[-3.4,.4],[2,.6],[4.6,-3.6]],['collerette',[-5,2.6]]);};
// 213 : elle déteste les thermomètres ; il y en a quatre
M[213]={lieu:42,L:[6.4,10.85],s:6,t:'nnbnmn',c:['thermometre','thermomètres','thermomètre','tous les'],l:-1.6};
P[213]=()=>{H(-3.4,-6.4,-2.2,[-4.3,2.4,'f']);V(-2.2,-6.6,-3.4);m(4.5,-1.4,3.8,.35);m(.4,-7.4,4.2,.35);z('flaque',1.4,-3.8);chat('cageChat',2.4,1.2,.4);pts(['thermometre',[-4.4,-5.4],[4.7,-3],[.4,-9],[-5,1.6,1.2]],['mamie',[-1,-2.2],[2.6,-5.8],[4.6,-8.4]],['perroquet',[-4.9,-9.4]],['collerette',[-.4,-.4]]);};
// 214 : le bain antipuces a débordé ; Doudou part en glissade, autant viser la glissade
M[214]={lieu:42,L:[6.4,10.85],s:2,t:'mn',l:-3.4};
P[214]=()=>{z('flaque',-1.6,1.8);z('flaque',.4,-.8);z('flaque',2.4,-3.4);m(-2.4,-4,.35,7);m(4.6,.8,3.2,.35);pts(['puces',[4.3,-5.6],[2.2,-7.2],[4.8,-8]],['aquarium',[.2,-8.8],[5.2,-3.6,1.57]],['balance',[3.4,-9.8]],['thermometre',[-.6,-5.6,1.2]],['collerette',[1.2,-5.2],[-4.8,1]],['mamie',[-.8,-3],[3.6,-1.2],[.6,2.9]],['perroquet',[-4.8,-7.6],[-.6,-7.4]],['baignoire',[-4.4,-4.6,1.57]]);};
// 215 : l'évasion, un seul tir : sous le mur, et par l'armoire à bombes antipuces
M[215]={lieu:42,L:[6.4,11.05],s:1,t:'n',l:-2.4};
P[215]=()=>{H(-.2,-6.4,6.4);m(3.4,2.4,.35,3.6);z('trou',5,1.2,1);z('trou',-4.9,-9.4,1);chem('puces',[[-3.6,-7.4],[-.6,-5.6],[2.6,-7.2],[4.8,-4.6]],2.35);pts(['aquarium',[-4.7,-5,.4],[1.6,-3],[4.4,-9.6]],['thermometre',[.6,-9.4]],['balance',[-2.4,-3.2]],['perroquet',[2.9,-4.9],[-2,-9.8]],['collerette',[-5.3,-2],[5.2,-7]],['mamie',[-3.6,1.6],[.6,1.4],[-1.6,-7.9]],['cageChat',[5,-1.7]]);};
// ---------- 44 Le salon de coiffure : les sèche-cheveux soufflent ----------
// 216 : viser à gauche pour arriver à droite, c'est le séchoir qui décide
M[216]={lieu:43,L:[6.2,10.65],s:2,t:'nn',l:-3.6};
P[216]=()=>{z('vent',0,-.6,12.4,4.6,17,0);H(-3.4,-6.2,6.2,[1.6,2.5]);pts(['laque',[1.6,-5.6],[3.9,-6.6],[-.8,-6.8]],['casqueChaud',[1.6,-8.2],[-3.2,-7.4]],['miroirCoiffe',[-.8,-9.6],[4.6,-9.2,-.5]],['perruque',[3.2,-8.6],[5.2,-5],[-4.9,-5]],['bigoudis',[-1.4,-5]],['shampoing',[-5,-9.4]],['mamie',[-2.6,-1.8],[5.3,-1.8],[4.2,1.4]],['bigoudis',[-4.8,2.8]]);};
// 217 : deux séchoirs face à face ; l'un emporte au fond, l'autre ramène par le milieu
M[217]={lieu:43,L:[6.2,10.65],s:3,t:'nnm',l:-4};
P[217]=()=>{z('vent',-4.3,-1.4,3.4,8,0,-15);z('vent',.1,-6.4,4,5.6,0,13);V(-2.3,-6.4,2);V(2.4,-10.65,1);H(1,-2.3,2.4);pts(['laque',[-.9,-1.6],[1.1,-3.4]],['perruque',[1.2,-.4],[-.9,-3.6]],['casqueChaud',[0,-5.2]],['shampoing',[1.5,-5.6],[-1.5,-6.4]],['bigoudis',[1.4,-8.6]],['miroirCoiffe',[-4.4,-9.8]],['mamie',[-5.4,-3.4],[3.8,-4],[4.9,-7],[4.4,.6]],['casqueChaud',[4.4,-9.4]]);};
// 218 : quatre perruques, et un paravent qui change d'avis
M[218]={lieu:43,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['perruque','perruques','perruque','toutes les'],l:1.4};
P[218]=()=>{z('vent',3,-3,6.8,3,13,0);m(-4.6,-4.6,3.6,.35);H(-7,-3,6.4,[-1.2,2.6],[3.6,2.6]);co(-1.2,-6.55,2.8,.3,[3.6,-6.55]);m(1.2,-8.95,.35,3.8);pts(['perruque',[-5,-6],[5.2,-4],[-1.2,-9.2],[3.8,-9.2]],['mamie',[-1.6,-2.8],[1.4,-4.6],[5.4,1]],['laque',[-5,-9.4]],['casqueChaud',[-4.6,.4]],['bigoudis',[2,.2]]);};
// 219 : le séchoir renvoie les saucisses à l'expéditeur ; une boule de pétanque, non
M[219]={lieu:43,L:[6.4,10.85],s:2,t:'nb',l:2.8};
P[219]=()=>{z('vent',0,-1.6,12.8,4,0,21);z('boule',.6,3.4);an(['perruque','bigoudis','shampoing'],-2.4,-7,1.5,6,{d:30});pts(['casqueChaud',[-2.4,-7]],['laque',[-.2,-4.6],[-4.6,-5.4]],['miroirCoiffe',[1.4,-8.4,.9],[-4.4,-9.8]],['mamie',[3,-4.6],[-3.4,1],[4.6,-.4],[2.6,-6.4]],['casqueChaud',[4.8,-9.2]],['perruque',[5,-6.6]]);};
// 220 : un seul tir ; le premier miroir donne une idée aux autres
M[220]={lieu:43,L:[6.4,11.05],s:1,t:'n',l:3.4,p:-1};
P[220]=()=>{V(-2.2,-5,4);H(4,-2.2,1);z('vent',-4.4,1,3.9,4,0,-9);chem('miroirCoiffe',[[-4.4,-3.8],[-4.2,-7],[-1.4,-9]],1.5);pts(['laque',[.6,-8.6],[2.8,-7.6],[4.6,-5.8]],['casqueChaud',[1.4,-6.4],[5,-8.4]],['perruque',[2.8,-9.8],[3,-5.2],[5.5,-4]],['shampoing',[-.4,-7.2]],['bigoudis',[.8,-10.2],[-5.5,-9.6]],['mamie',[.4,0],[3.8,-1],[.2,-3.6],[4.8,2.2]]);};
// ---------- 45 Dans le frigo de Mémé : ça glisse, et il fait noir quand la porte se ferme ----------
// 221 : trois rayons debout ; on entre par la droite, on ressort dans les cornichons
M[221]={lieu:44,L:[6.2,10.65],s:2,t:'nn',l:4,p:-1};
P[221]=()=>{z('glace',0,-3,12.4,13);V(2.2,-6.6,4);V(-2,-10.65,-1.4);H(-1.4,-2,2.2);pts(['restes',[0,-4],[-.4,-6.6],[3.6,-8.6]],['cornichons',[-1.2,-5.2],[.9,-5.4],[.8,-8.2]],['lait',[-.9,-9.4],[1.2,-2.9,1.57]],['yaourts',[1.2,-9.6],[-1.2,-2.8]],['brocoli',[5.3,-2],[-4.8,2]],['beurre',[-4.4,-4]],['mamie',[3.2,-3.6],[-4.6,-7],[-3.4,-1.2],[0,.6]]);};
// 222 : quelqu'un a refermé la porte ; on suit les briques de lait dans le noir
M[222]={lieu:44,L:[6.2,10.65],s:2,t:'nn',l:-2.4,nuit:true};
P[222]=()=>{chem('lait',[[1.4,3.4],[3.4,.8],[3,-2.4],[.2,-4],[-3,-4.6],[-4.4,-7.4]],1.4);pts(['restes',[-3.6,-9]],['cornichons',[-1.6,-9.2],[-5.4,-9.2]],['yaourts',[1.6,-1.2],[4.9,-4]],['beurre',[2,-7]],['oeufs',[-1.4,-.6],[4.8,-8.8]],['brocoli',[-4.9,-.4],[.2,-7.8]],['mamie',[.4,-1.8],[-2.6,1.6],[5,2.4]]);};
// 223 : quatre boîtes oubliées au fond ; elles sautent, et l'une ouvre le chemin de l'autre
M[223]={lieu:44,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['restes','restes','reste','tous les'],l:1};
P[223]=()=>{z('glace',-.6,-7.4,6.4,6);H(-3,-6.4,-2.2,[-4.3,2.4,'f']);V(-2.2,-6.4,-3);V(3,-7.6,-3.8);H(-3.8,3,6.4);m(-4.8,1.6,3,.35);pts(['restes',[-4.6,-.2],[-4.4,-4.9],[4.9,-5.4],[.2,-9.6]],['mamie',[-.8,-1.2],[2,-7.4],[5,-1.8]],['cornichons',[1.6,-3.6]],['lait',[-4.8,-9.4,.7]],['beurre',[4.6,1.6]]);};
// 224 : le bac à légumes a trois compartiments, et un couvercle qui n'en ferme qu'un
M[224]={lieu:44,L:[6.4,10.85],s:4,t:'nnbn',l:3};
P[224]=()=>{z('glace',-2.6,-3.6,7.6,13);V(1.5,-10.85,1,[-8.5,3],[-4.7,2.9],[-1,3]);H(1,1.5,6.4);H(-2.85,1.5,6.4);H(-6.55,1.5,6.4);co(1.1,-1,.3,3.2,[1.1,-4.7],[1.1,-8.5]);pts(['restes',[3.6,-1]],['brocoli',[5.3,-.2]],['cornichons',[5.2,-1.9]],['restes',[3.1,-4.7]],['lait',[5,-4]],['yaourts',[4.9,-5.6]],['restes',[3.2,-8.4]],['cornichons',[4.9,-7.6]],['beurre',[4.6,-9.8]],['mamie',[-.6,-2.9],[-.6,-6.5]],['oeufs',[-5.3,-5]],['yaourts',[-5,-9.8]],['lait',[-3.2,-9.4,1.2]]);};
// 225 : un seul tir ; le canon à mayonnaise vise les restes
M[225]={lieu:44,L:[6.4,11.05],s:1,t:'b',l:2};
P[225]=()=>{z('canon',-4.8,2.6,.86);m(-2.4,3.6,.35,4);m(1.9,1,.35,3);chem('restes',[[2.6,-4],[4.7,-6.2],[2.4,-8.2],[-.8,-7.6],[-3.4,-6.2]],2.4);pts(['cornichons',[5.3,-4],[.8,-5.8],[-1.2,-9.6]],['lait',[-4.8,-7.8,.6],[4.4,-9.8]],['yaourts',[.6,-9.8],[-2,-4.6]],['beurre',[-4.9,-4]],['oeufs',[5.5,-8.2]],['brocoli',[-5,-10]],['mamie',[3.6,-.8],[-1,.2],[5,1.8],[-3,-1.6]]);};
// ---------- 46 Le bureau : chaises à roulettes, photocopies et paperasse ----------
// 226 : la course de chaises à roulettes ; attendre son tour n'est pas possible, doser oui
M[226]={lieu:45,L:[6.2,10.65],s:2,t:'nn',l:0};
P[226]=()=>{pts(['chaiseRoule',[-2.4,1.4],[2.4,-1.2],[-2.4,-3.6]]);H(-5.8,-6.2,6.2,[2.8,2.4]);pts(['cafetiere',[2.8,-8],[.4,-7.6],[-2,-8.2]],['photocopieuse',[4.9,-9.6],[-.8,-9.6]],['dossiers',[1.4,-9.2],[5.3,-7.2]],['classeur',[-4,-7.8,.8]],['posteTravail',[-4.7,-9.8]],['mamie',[-.4,-4.6],[5.2,-4.2],[-5,.2],[4.9,1.4]]);};
// 227 : le tapis du courrier rend tout à l'expéditeur ; il vaut mieux passer par le mur
M[227]={lieu:45,L:[6.2,10.65],s:3,t:'nnm',l:2.4};
P[227]=()=>{z('tapis',3.2,-2.4,5.8,9,0,8);H(-1,-6.2,.2,[-3.4,2.5,'f']);V(.2,-7.6,-1);pts(['cafetiere',[-3.3,-3],[-4.7,-5.2]],['dossiers',[-1.3,-2.6],[-1.2,-5]],['posteTravail',[-4.4,-7.4]],['classeur',[-1.2,-7.4,.4]],['photocopieuse',[-3,-9.6],[4.6,-9.4]],['mamie',[-.8,.6],[1.6,-5],[4.8,-6.2]],['cafetiere',[1.6,-9.2]],['dossiers',[-5.4,.8]]);};
// 228 : la réunion de neuf heures ; elle sera courte
M[228]={lieu:45,L:[6.4,10.85],s:5,t:'nbnmn',c:['*','objets','objet'],l:-2};
P[228]=()=>{m(3.4,-1.4,.35,3.6);m(-3.6,-6.6,3.2,.35);z('trou',5,1.8,1);z('trou',-4.9,-9.2,1);pts(['posteTravail',[.4,-4.8]],['chaiseRoule',[0,-2.2]],['cafetiere',[4.7,-4.6]],['dossiers',[-4.8,-5.4],[-2.6,-8.4]],['photocopieuse',[3.6,-9.4]],['mamie',[-1.8,-6],[1.8,-7.4]]);};
// 229 : l'open space ; quatre coins de bureau, deux pleins de café, deux pleins de Mémé
M[229]={lieu:45,L:[6.4,10.85],s:3,t:'nnm',l:3.4,p:-1};
P[229]=()=>{m(-2.6,-1.4,.35,3.6);m(-2.6,-1.4,3.6,.35);m(2.6,-6.2,.35,3.6);m(2.6,-6.2,3.6,.35);pts(['cafetiere',[-3.6,-2.6],[3.6,-7.4],[1.5,-5]],['dossiers',[-4.5,-2.5],[-3.6,-3.6],[4.6,-7.4]],['posteTravail',[-4.7,-4.8],[4.9,-9.4]],['photocopieuse',[3.4,-8.8]],['classeur',[.3,-4.2,.8]],['mamie',[-1.4,-.2],[3.8,-4.9],[-4,.2]],['dossiers',[1.4,-9.8],[-1.4,-7.4]],['photocopieuse',[-4.6,-8.6]]);};
// 230 : un seul tir ; les classeurs s'écroulent en spirale jusqu'à la machine à café
M[230]={lieu:45,L:[6.4,11.05],s:1,t:'n',l:-2.6};
P[230]=()=>{H(1.2,-6.4,2.5);V(2.5,-2.6,3.6);chem('classeur',[[4.8,-1.6],[5,-4.4],[3.6,-7.8],[-.4,-9.2],[-4,-7.4],[-4.6,-3.6]],1.42);pts(['cafetiere',[-2.6,-3],[-.4,-4]],['photocopieuse',[1.2,-5.6],[-1.6,-6]],['dossiers',[.8,-3],[-3,-4.9],[-.8,-.6]],['posteTravail',[.4,-7.2]],['mamie',[1.2,-1.2],[5.2,.6],[-4.6,-.8],[-5.4,-9.2]],['dossiers',[5.5,-9.6],[-5,3.4]]);};
// ---------- 47 Le bowling : la boule, la vraie, et un flipper ----------
// 231 : dix quilles ; elles ont vu la boule, elles ne sont pas rassurées
M[231]={lieu:46,L:[6.2,10.65],s:2,t:'nn',l:-3.2};
P[231]=()=>{z('boule',-.6,2.6);for(let r=0;r<4;r++)for(let i=0;i<=r;i++)o('quille',2.2+(i-r/2)*.96,-4.6-r*.92);pts(['jukebox',[2.2,-9.6]],['nachos',[4.8,-9.2],[-1.6,-8.8]],['chaussures',[-4.8,-6.4,1.2]],['sodas',[-3.4,-9.4]],['mamie',[-.6,-3],[4.8,-3],[-2.8,-1.2],[2.4,.6]],['flipper',[-5.2,-1.6]],['nachos',[-.4,-6.6]]);};
// 232 : le spare impossible : une quille dans chaque coin, deux boules, et Mémé au milieu
M[232]={lieu:46,L:[6.4,10.85],s:3,t:'nnb',l:.8};
P[232]=()=>{z('boule',-3.6,2.2);z('boule',4,.8);V(-1.8,-10.85,-3);V(2,-8.6,-1);pts(['quille',[-4.9,-8.8],[-4,-9.4],[-4.2,-7.9],[4.6,-8.6],[5.4,-9.3],[5.4,-7.9]],['sodas',[-3.2,-6.2],[4.2,-5.2]],['nachos',[-5.2,-4.8],[5.5,-3.4]],['jukebox',[.2,-9.8]],['mamie',[.2,-6.6],[-2.8,-1.4],[2.6,1.4]],['chaussures',[-5.1,-10.2],[3.6,-10.2]],['flipper',[-5.3,-.8]]);};
// 233 : six quilles se sont sauvées, par deux
M[233]={lieu:46,L:[6.4,10.85],s:7,t:'nnmnbnn',c:['quille','quilles','quille','toutes les'],l:-3.4};
P[233]=()=>{z('boule',1.8,1.4);V(-2.6,-4.6,-2);H(-4.6,-6.4,-2.6);m(5.2,-5.2,2.4,.35);H(-7,-3.6,1,[-1.2,2.4,'f']);V(1,-10.85,-7);V(-3.6,-10.85,-7);pts(['quille',[-4.9,-3.4],[-4,-3.7],[4.6,-6.6],[5.4,-7],[-1.8,-8.8],[-.7,-8.6]],['mamie',[.9,-3.4],[2.6,-7.6],[5,-.4]],['sodas',[3,-9.6]],['chaussures',[2.6,-2.6,.8]],['jukebox',[-5,1.4,1.57]]);};
// 234 : pas de boule ici, c'est le flipper : la saucisse rebondit, Doudou suit
M[234]={lieu:46,L:[6.4,10.85],s:4,t:'nmmn',l:4.6,p:-1};
P[234]=()=>{V(3.1,-2.6,5);m(-4.7,.4,3.2,.35);pts(['ressort',[-2.4,-5.4],[.6,-6.8],[-.4,-3.4],[-4,-8],[3.4,-8.8]],['quille',[-1.2,-5],[-3.2,-6.6],[-.8,-8.2],[1.6,-4.6]],['flipper',[-5.2,-4.6],[1.9,-1.6]],['jukebox',[-1.6,-10.1]],['nachos',[1.4,-9.6],[-4.9,-1.4]],['sodas',[-5.3,-9.8],[1.9,-8.2]],['mamie',[.8,1.4],[4.8,-4]],['quille',[5.4,-9.6],[5.2,-7.4]]);};
// 235 : un seul tir ; canon, boule, et la boule à facettes tombe sur la piste
M[235]={lieu:46,L:[6.6,11.05],s:1,t:'n',l:3.8,p:-1};
P[235]=()=>{z('canon',-4.8,3,.92);z('boule',-1.2,.3);lustre(-2.4,-6.6,2.9,3.7,-3.5);m(1.4,3.2,.35,3.6);an('quille',-2.4,-6.6,1.9,9);an('quille',-2.4,-6.6,.8,3);pts(['jukebox',[-2.3,-9.9]],['flipper',[5.6,-5]],['chaussures',[1.6,-1.7,.9]],['sodas',[1.8,-6.8],[4.4,-7.4]],['nachos',[3.4,-9],[5.3,-9.6]],['mamie',[-3.8,-1.4],[.9,-3.9],[4.4,.2],[-5.4,-4]]);};
// ---------- 48 La piscine : plongeoirs, grand bain et courant ----------
// 236 : le petit bain est fermé ; trois plongeoirs, mais celui d'en face saute trop loin
M[236]={lieu:47,L:[6.4,10.65],s:2,t:'nn',l:1};
P[236]=()=>{boite(0,-3,5.6,5,{});z('saut',0,2.6);z('saut',-4.8,-3);z('saut',4.8,-4.6);pts(['chlore',[0,-3],[1.6,-1.8]],['bouee',[-1.6,-1.8],[1.5,-4.4],[-.1,-4.7]],['bonnets',[-1.7,-4],[.3,-1.4]],['frites',[1.9,-3.2],[-2,-2.9]],['mamie',[0,-6.9],[1.3,-7.6],[-1.3,-7.8],[-2.8,1]],['casiers',[4.4,-9.6],[-4.6,-9.4]],['bouee',[5,1.6]]);};
// 237 : la rivière à courant ; elle fait le tour de l'île, il suffit de savoir où monter
M[237]={lieu:47,L:[6.4,10.85],s:3,t:'nnb',l:-3.2};
P[237]=()=>{z('tapis',-4.8,-3.2,2.6,8.4,0,-5.5);z('tapis',0,-8.8,12,2.4,5.5,0);z('tapis',4.8,-3.2,2.6,8.4,0,5.5);V(-3.2,-7.2,.8);H(.8,-3.2,3.2);V(3.2,-7.2,-2.4);H(-7.2,-3.2,3.2);pts(['chlore',[1.4,-3],[-1.2,-4.8]],['bouee',[2,-1],[-1.9,-.8],[0,-6]],['frites',[2,-5.6],[-2,-6]],['casiers',[-.6,-2.4,.5]],['bonnets',[1.9,-6.4],[.4,-4.2]],['mamie',[-5.2,-9.9],[4.9,2.4]],['canards',[5.4,-10]]);};
// 238 : quatre bouées, chacune dans son bassin
M[238]={lieu:47,L:[6.4,10.85],s:5,t:'nnbnm',c:['bouee','bouées','bouée','toutes les'],l:2.2};
P[238]=()=>{z('eau',-3.8,-3.8,5,3.6);z('eau',3.6,-8,5.4,3.6);z('saut',4.6,1.6);H(-.6,2.6,6.4);V(2.6,-4,-.6);H(-4,2.6,6.4);V(-1.4,-6.2,-2.4);m(-4.2,-6.2,4.4,.35);pts(['bouee',[-4.9,-4.6],[4.6,-2.4],[4.8,-8.4],[-2.6,-8.8]],['mamie',[0,-1.2],[1.4,-5.6],[-5,-8.6]],['chlore',[.8,-9.4]],['frites',[-5,.6]],['casiers',[-1.6,1.6,.4]]);};
// 239 : un canard géant s'est assis sur les bouches d'eau ; le boudin d'abord
M[239]={lieu:47,L:[6.4,10.85],s:4,t:'bnnb',l:-2.6};
P[239]=()=>{o('canardGeant',1.6,-5.4);z('flaque',-1.2,-1.4);z('flaque',4.2,-1.6);m(-2.4,-5.8,.35,4.6);pts(['bouee',[4.6,-4.8],[-.8,-7.4],[3.4,-7.9]],['frites',[4.9,-6.6],[1.2,-8.2]],['bonnets',[-.8,-3.4],[3.6,-3]],['chlore',[-4.5,-7.6]],['casiers',[-4.6,-9.6],[5,-9.6,-.5]],['mamie',[-1,.8],[-4.6,-3],[3.8,.8]],['canards',[-5,1.2]]);};
// 240 : un seul tir ; le plat retentissant : on tombe à côté de la boule et c'est elle qui part
M[240]={lieu:47,L:[6.4,11.05],s:1,t:'b',l:-3.4};
P[240]=()=>{z('saut',-1,4.4);H(1.2,-6.4,6.4);z('boule',1.3,-1.6);chem('casiers',[[3.4,-5],[4.6,-7.4],[2,-9.2],[-1.6,-9]],1.5);pts(['chlore',[-3.4,-7.6],[-4.6,-5.4]],['bouee',[2.4,-3],[-5.2,-9.4],[-1.8,-5.8]],['bonnets',[1.4,-7],[5.5,-5]],['frites',[.4,-5.4],[5.4,-9.9]],['mamie',[-2.4,-1.6],[5,-1],[-.9,-3.6],[3.4,3.2]],['canards',[-5.3,-2.4]]);};
// ---------- 49 Le commissariat : cellule, tunnels et portes ----------
// 241 : Doudou est en cellule ; la grille s'ouvrira au deuxième tir, le mur tout de suite
M[241]={lieu:48,L:[6.2,10.85],s:3,t:'nnm',l:.6};
P[241]=()=>{H(2.8,-6.2,6.2,[-4,2.5,'f'],[4,2.5]);co(4,3.13,2.8,.3,[0,3.13]);V(.4,-4.6,2.8);pts(['extincteur',[-3.9,.6],[-2.2,-2.2]],['donuts',[-5.2,-1.4],[-1,.4]],['machineEcrire',[-4.6,-3.8]],['gyrophare',[-.9,-4]],['avisRecherche',[4,-1.4],[2.4,-7,.6]],['motoFlic',[2,-3.4]],['extincteur',[4.6,-4.4]],['donuts',[4.9,-7]],['mamie',[4.4,.9],[-3.6,-7],[-1.2,-7.4],[.6,-9]],['machineEcrire',[5,-9.6]],['gyrophare',[-5,-9.6]]);};
// 242 : trois tunnels d'évasion ; un seul sort loin des vases
M[242]={lieu:48,L:[6.4,10.85],s:2,t:'nb',l:2.2};
P[242]=()=>{H(-.4,-6.4,6.4);z('trou',-5.1,3,1);z('trou',4.6,-2.6,1);z('trou',-1.6,1.2,2);z('trou',-4.8,-9.4,2);z('trou',5.1,1.8,3);z('trou',-1,-5.4,3);V(1.6,-10.85,-3.4);pts(['extincteur',[4.4,-5],[3,-7.2],[5.1,-8]],['motoFlic',[5.6,-5.4]],['donuts',[2.8,-4.8],[3.2,-9.4]],['avisRecherche',[4.6,-10.1]],['machineEcrire',[-4.7,-2.4]],['mamie',[-3.6,-7.6],[-5.2,-7],[-2.4,-3.6],[.4,-7.2],[-2.7,-9.4]],['gyrophare',[.5,-2],[2.9,2.4]]);};
// 243 : quatre boîtes de donuts, et pas un policier qui veuille partager
M[243]={lieu:48,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['donuts','boîtes de donuts','boîte de donuts','toutes les'],l:-3};
P[243]=()=>{boite(4.6,-2.6,3.6,3.2,{n:[0,2.4]});z('trou',-5.1,-.6,1);z('trou',0,-9.6,1);H(-7.8,-2.2,2.4);V(-2.2,-10.85,-7.8);V(-3,-5.6,-2.4);o('porte',-4.75,-2.4);pts(['donuts',[4.6,-3],[1.6,-9.7],[-4.8,-4.6],[5,-8.6]],['machineEcrire',[-.2,-5.2]],['mamie',[-4.6,-8.2]],['motoFlic',[-.4,1,1.2]],['gyrophare',[4.8,1.6]],['extincteur',[-5.4,-9.9]]);};
// 244 : trois cellules, trois portes ; derrière l'une, la corde du lustre de la salle des coffres
M[244]={lieu:48,L:[6.4,10.85],s:3,t:'nnn',l:0};
P[244]=()=>{H(-1.2,-6.4,2.2,[-4.5,1.8],[-.9,1.8]);V(-2.7,-5.6,-1.2);V(.9,-5.6,-1.2);H(-5.6,-6.4,.9);o('porte',-4.5,-1.2);o('porte',-.9,-1.2);lustre(-3.4,-8.4,2.3,-.9,-3.8);z('lustre',3.9,-6.8,2);o('attache',-4.6,-3.8);pts(['machineEcrire',[-3.4,-8.4]],['avisRecherche',[-4.9,-7.4],[-1.6,-9.8]],['donuts',[-2,-7.4],[-4.9,-9.6]],['motoFlic',[-3.3,-9.9,1.57]],['mamie',[3.4,-6],[4.8,-7],[3.4,-7.9],[2.6,-2.8]],['gyrophare',[-1.9,-4.9],[.2,-4.9]],['donuts',[5,-.4]],['machineEcrire',[4.6,-10]]);};
// 245 : un seul tir ; un extincteur ouvre le mur du suivant
M[245]={lieu:48,L:[6.6,11.05],s:1,t:'n',l:3.8,p:-1};
P[245]=()=>{H(.8,-6.6,6.6,[-3,2.4,'f']);V(.2,-11.05,.8,[-5.6,2.4,'f']);pts(['extincteur',[-3.1,-1.2],[-4.4,-3.3],[-2.2,-4.3],[-1.3,-6.3],[2,-5.6],[4.2,-4.6],[3.4,-7.4]],['motoFlic',[-5.5,-5.6],[5.7,-2.6]],['donuts',[-.9,-3],[2.2,-3.6],[4.9,-6.4]],['machineEcrire',[-4.4,-7.8],[2.4,-9.6]],['avisRecherche',[-2.2,-9.6],[5,-9]],['gyrophare',[1.5,-7.6],[-5.3,-9.9]],['mamie',[-.8,2.4],[-5.4,2.6],[1.8,-1.2],[4.2,-.9]]);};
// ---------- 50 La préhistoire : menhirs, rochers et laine de mammouth ----------
// 246 : le cercle de pierres tenait debout depuis cinq mille ans
M[246]={lieu:49,L:[6.2,10.65],s:2,t:'nn',l:3.2,p:-1};
P[246]=()=>{an('menhir',-1,-3.4,3.1,10,{d:118,f:405,a:'r'});pts(['volcan',[-1,-3.4]],['oeufDino',[-1.9,-1.9],[.5,-4.4]],['grosOs',[-2.5,-4.2],[.4,-2.3]],['fresque',[4.6,-8.6,-.6],[-4.4,-9.4,.5]],['mamie',[4.4,-4.6],[-.4,1.8],[-5.2,-.4],[3.4,-.6]],['massues',[-5.2,-7],[1.8,-9]]);};
// 247 : la grotte est bouchée ; le rocher qui la bouche a un cousin
M[247]={lieu:49,L:[6.2,10.65],s:2,t:'nb',l:-2};
P[247]=()=>{z('boule',3.3,2.8);z('eau',0,.2,12.4,2);H(-3.2,-6.2,6.2,[1.8,2.6,'f']);m(-1.2,-5.4,.35,4);pts(['volcan',[2.9,-5.6],[.8,-7.6]],['oeufDino',[4.9,-5],[.6,-5.2]],['fresque',[4.4,-8],[-3.6,-5]],['grosOs',[2.8,-8.8],[-1.2,-8.6]],['menhir',[-3.6,-8,.9],[1.2,-9.6]],['mamie',[-3.6,-1.8],[4.6,-1.9],[-.9,1.8],[-5.2,-9.4]],['massues',[5.4,-9.8]]);};
// 248 : quatre nids ; les parents ne sont pas loin, mais ils sont en vase
M[248]={lieu:49,L:[6.4,10.85],s:6,t:'nnbnmn',c:['oeufDino','œufs','œuf','tous les'],l:-.6};
P[248]=()=>{z('boule',-4,1.8);V(-2.4,-5,-.8);V(3,-4.2,0);H(0,3,6.4);z('canon',4.8,2.6,-.72);H(-7,-1,3.2);V(3.2,-9,-7);pts(['oeufDino',[-5,-6.8],[4.8,-1.6],[1.2,-8.6],[-3.9,-2.6]],['mamie',[-4.4,-4.6],[.6,-3],[5,-6.2]],['volcan',[-2.8,-9.2]],['menhir',[5,-9.4]],['grosOs',[.8,1.2]]);};
// 249 : le mammouth a perdu sa pelote ; il était assis dessus
M[249]={lieu:49,L:[6.4,10.85],s:4,t:'nbmn',l:-1};
P[249]=()=>{z('laine',-.6,6.2);o('mammouth',1,-2.6);an(['grosOs','oeufDino','massues'],1,-2.6,2.5,7,{d:-150,f:120});m(-3.4,-3.4,.35,5);pts(['volcan',[-4.8,-7.6],[4.4,-8.4]],['fresque',[-1.6,-9.2],[1.6,-9.6]],['menhir',[-5,-1.4,1.57]],['mamie',[-1.8,1.6],[4,1.4],[-.9,-7],[4.9,-5.6]],['oeufDino',[-4.9,-9.9]]);};
// 250 : un seul tir ; ne jamais réveiller quatre volcans
M[250]={lieu:49,L:[6.6,11.05],s:1,t:'m',l:-3.8};
P[250]=()=>{H(1.4,-6.6,2);V(2,-3.4,1.4);z('glace',4.3,-.6,4.4,8);chem('menhir',[[4.5,-4.6],[3,-6.8],[.2,-6.4]],1.5);pts(['volcan',[-1.8,-6],[-4,-7.8],[-4.2,-4.6],[-1.4,-8.8]],['fresque',[-5.5,-6.2,1.57],[1,-9.9]],['oeufDino',[-2.6,-3.4],[-5.4,-9.8],[1.2,-8]],['grosOs',[-.2,-4.3],[-3,-10]],['massues',[5.3,-7.6]],['mamie',[-4.6,-1.4],[.6,-1],[5.7,-5.2],[.4,2.8]],['fresque',[4.6,-9.6]]);};
// ---------- 51 Le magasin de porcelaine : on avait dit pas de chien ----------
// 251 : l'allée des vases ; ne pas remuer la queue
M[251]={lieu:50,L:[6.2,10.65],s:2,t:'nn',l:-3.6};
P[251]=()=>{li('mamie',-5.2,2.6,-.6,-4.2,5);li('mamie',-1.9,3.2,2.9,-3.6,5);pts(['samovar',[2.4,-6.6],[.2,-7.6]],['theiere',[1.2,-5.4],[3.9,-5.4]],['vaisselle',[2.4,-9.3],[5,-7.4,1.57]],['cygne',[-1.6,-6.6],[4.2,-8.9]],['soupiere',[-.9,-9.2],[-4.8,-6.4]],['chatChance',[-3.4,-8.8],[5.2,-2.6]],['theiere',[4.8,1.4]]);};
// 252 : les buffets tombent en file indienne ; par un bout, sur les théières ; par l'autre, sur Mémé
M[252]={lieu:50,L:[6.2,10.65],s:2,t:'nb',l:3.6,p:-1};
P[252]=()=>{chem('vaisselle',[[3.8,-3.4],[1.4,-5.2],[-1.6,-5.4],[-3.8,-3.4]],1.5);m(3,-1.2,2.6,.35);pts(['mamie',[4.7,-4.6],[5.1,-6],[3.6,-6.6],[-.6,-1.6],[.8,-3]],['samovar',[-4.8,-1.6]],['theiere',[-5.3,-3.2],[-3.4,-.4]],['cygne',[-4.9,.2],[-.2,-7.2]],['chatChance',[-2.2,-8.2],[1.8,-9]],['soupiere',[-4.8,-6.8],[4.9,-9.2]],['samovar',[-.2,-9.2]]);};
// 253 : quatre chats porte-bonheur ; chacun a choisi son garde du corps
M[253]={lieu:50,L:[6.4,10.85],s:7,t:'nnbnmnn',c:['chatChance','chats porte-bonheur','chat porte-bonheur','tous les'],l:1.8};
P[253]=()=>{m(-3.9,-2,.35,3);H(-3.5,-6.4,-3.9);H(-6.2,1.8,6.4,[4.9,2.4]);V(1.8,-9.6,-6.2);z('tapis',-1.2,-7.8,4.6,2.2,-5,0);pts(['chatChance',[-5.2,-2.2],[3.4,-8],[5.2,-.6],[-4.9,-8]],['mamie',[-5.2,-.4],[3.6,-.6],[2.6,-4.4]],['theiere',[.2,-2.6]],['vaisselle',[-.6,-10.2]],['samovar',[5.2,-9.9]]);};
// 254 : tout doit disparaître, disait l'affiche
M[254]={lieu:50,L:[6.4,11.05],s:7,t:'nbnnmnn',c:['*','objets','objet'],l:-3};
P[254]=()=>{z('saut',3.4,3.8);H(-.4,1.4,6.4);V(1.4,-4.4,-.4);H(-4.4,1.4,6.4);m(-3.2,-4.4,.35,3);pts(['theiere',[3,-2.2],[4.8,-2.8]],['vaisselle',[-5,-5.4,1.57]],['soupiere',[-.8,-5.4]],['cygne',[4.6,-7.6]],['samovar',[.6,-9.2]],['chatChance',[-4.8,-9.6]],['mamie',[2.4,-6.4],[-2,-8]]);};
// 255 : pour une fois, c'est l'éléphant qui devrait s'inquiéter
M[255]={lieu:50,L:[6.6,11.05],s:3,t:'bmm',l:-1.6};
P[255]=()=>{boite(.4,-5.6,7,7,{s:[1.4,3.4]});o('elephant',-.6,-6.2);pts(['theiere',[3.1,-3.2],[-2.2,-3.2]],['cygne',[2.2,-6],[-.4,-3.4]],['soupiere',[2.6,-8.2],[-2.2,-8.5]],['samovar',[1.6,-8.5]],['chatChance',[3.2,-4.6]],['mamie',[-1.4,-.4],[4.4,-.6],[-4.6,-4.6],[5.4,-5]],['vaisselle',[-5.3,-8.4,1.57]],['theiere',[5.4,-9.8]]);};
// ---------- 52 L'anniversaire de Doudou : tout le monde est invité ----------
// 256 : les ballons allègent tout ; quelqu'un souffle les bougies, un peu fort
M[256]={lieu:51,L:[6.2,10.65],s:2,t:'nn',l:4,p:-1,lune:true};
P[256]=()=>{z('vent',1.4,-1.2,9.6,3.6,-13,0);m(-3.6,-1.6,.35,6.4);H(-4.8,-3.6,3);an(['bougie','ballons'],-.6,-7.6,1.6,8);pts(['gateauOs',[-.6,-7.6]],['cotillons',[-4.6,-5.6],[2.4,-9.2]],['ballons',[-5.2,-2.6],[5,-7]],['pizza',[4.6,-9.6]],['cadeaux',[-4.6,-9.8]],['mamie',[-2.2,-3.6],[1.4,-3.8],[4.9,-3.9],[.4,2.2]],['chapeauxFete',[-5.1,1.4]]);};
// 257 : le petit train tourne autour du buffet ; au milieu, un seau de baballes que personne n'a rangé
M[257]={lieu:51,L:[6.6,11.05],s:2,t:'nb',l:-3};
P[257]=()=>{C().tr=[.6,-4,4.2];for(let i=0;i<5;i++)o(i?'wagon':'loco',0,-4,i*.36);z('trou',-5.3,1.8,1);z('trou',1.9,-6.4,1);o('seau',.2,-2.6);pts(['cotillons',[.2,-5],[2.4,-4.2]],['gateauOs',[1.1,-3.5]],['pizza',[-1.2,-4]],['ballons',[.4,-6.6],[2.5,-2.6]],['cadeaux',[-5,-9.6],[5.6,-9.4]],['mamie',[-1.8,2.4],[2.4,2.4],[-5.4,-5.4],[.4,-9.9]],['chapeauxFete',[3.2,-9.8],[-1,-5.6]],['sono',[5.7,1.2]]);};
// 258 : trois gâteaux, deux Bidouchon, zéro part pour les invités
M[258]={lieu:51,L:[6.4,10.85],s:5,t:'nnmnb',c:['gateauOs','gâteaux','gâteau','tous les'],l:2.6};
P[258]=()=>{chat('cageChat',-4.4,-1.6);chat('jukebox',4.6,-6);H(-4.2,-6.4,-.8,[-2.4,2.4]);co(-2.4,-3.75,2.6,.3,[-5,-3.75]);V(-.8,-7.4,-4.2);m(4.4,-4.2,3.6,.35);pts(['gateauOs',[-4.7,-6.4],[4.9,-8.4],[1.2,-9.4]],['mamie',[.8,-2],[2.6,-7],[-3.2,-9.2]],['ballons',[-4.8,1.8]],['cotillons',[-.9,-9.2]],['cadeaux',[4.8,.8]]);};
// 259 : le clou du spectacle est au plafond, et le sol est plein de limonade
M[259]={lieu:51,L:[6.6,11.05],s:3,t:'nbn',l:-.8};
P[259]=()=>{lustre(-3.2,-7.2,2.6,4.9,-2.6);z('saut',-4.6,2.2);z('flaque',1.4,-2.4);H(-3.8,-6.6,-.4);V(-.4,-9,-3.8);H(-.8,2.6,6.6);V(2.6,-3.6,-.8);z('tapis',3.4,-6,6,2.2,4.5,0);an(['gateauOs','ballons','pizza'],-3.3,-7.4,1.6,6,{d:20});pts(['cotillons',[-3.3,-7.4],[4.9,-7.9]],['cadeaux',[1.4,-9.6],[5.5,-9.7]],['chapeauxFete',[3.4,-9],[-5.4,-1.4]],['sono',[1,-7.4]],['mamie',[-1.2,-1.6],[3,1.2],[1.6,-4.4],[-2,.8]]);};
// 260 : la piñata a la tête de Bidouchon ; tout le monde tape, et tout sert
M[260]={lieu:51,L:[6.8,11.85],s:4,t:'nbmn'};
P[260]=()=>{o('pinata',-1.4,-6.4);V(-4.4,-9.6,-3.4);H(-3.4,-4.4,2.2,[-.9,2.4,'f']);V(2.2,-7.4,-3.4);z('boule',1.6,2.8);z('canon',5.4,2.6,-.06);z('trou',-5.6,2.6,1);z('trou',-1.6,-10.4,1);lustre(4.7,-8.4,1.9,-5.6,-7);z('saut',-3,1.2);chat('jukebox',5.6,-3.2,1.57);pts(['cotillons',[-3.3,-4.6],[1.1,-8.4],[4.7,-8.4]],['gateauOs',[.9,-4.7],[3.9,-7.6],[5.7,-9.4]],['ballons',[-3.5,-8.4],[3.8,-9.7],[-5.6,-9.4]],['pizza',[1.6,-10.4]],['cadeaux',[5.8,-6.3],[-5.6,-4.6]],['chapeauxFete',[-5.6,-.6],[.8,-1]],['mamie',[-3,-1.6],[3.4,-.8],[3.3,-5.2],[-.2,.9]]);};
return M;};
