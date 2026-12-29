// NIVEAUX 131 À 160 : six mondes de plus, mêmes exigences que plans-suite.js (un verrou à comprendre, le hasard ne suffit pas). Chargé par plans.js.
module.exports=({P,M,boite,o,li,an,chem,pts,m,z,chat,C})=>{
// mur percé : un mur horizontal en y, de a à b, avec des passages [centre, largeur]
const perce=(y,a,b,...T)=>{let x=a;for(const [c,l] of T){if(c-l/2-x>.3)m((x+c-l/2)/2,y,c-l/2-x,.35);x=c+l/2;}if(b-x>.3)m((x+b)/2,y,b-x,.35);};
// ---------- 27 Métro : tapis roulants, portillons, tunnels ----------
// 131 : seul l'escalator de gauche mène au quai du fond
M[131]={lieu:26,L:[6.2,10.45],s:3,t:'nnm'};
P[131]=()=>{m(-3.2,-1.2,.35,8.2);m(1.6,-5.3,9.6,.35);z('tapis',-4.7,-1.2,2.4,8,0,-6);pts(['valises',[-1.4,-7],[1,-7],[3.4,-7]],['sodas',[-.2,-8.5],[2.4,-8.7],[4.9,-7.8]],['guichet',[-2.8,-9.7],[4.6,-9.7]],['affichage',[1,-9.9]],['mamie',[0,1],[2.6,-1.6],[-1.6,-3.6]],['sieges',[4.4,1.4],[4.4,-3.6]],['poubelle',[1,-3.4]]);};
// 132 : trois portillons, une seule ligne droite les traverse
M[132]={lieu:26,L:[6.2,10.45],s:2,t:'nb',l:-3.4};
P[132]=()=>{perce(1.6,-6.2,6.2,[-.1,2]);perce(-2,-6.2,6.2,[1.6,2]);perce(-5.6,-6.2,6.2,[3.3,2]);pts(['mamie',[-3.2,-.4],[4.4,.2],[-1.6,-3.8],[5,-3.8]],['velo',[-4.8,-.4,1.57]],['poubelle',[-4,-4]],['sodas',[4.4,-7.6],[1.6,-7.6],[-1.2,-7.8]],['valises',[3,-8.6],[.2,-8.9],[5.3,-9]],['guichet',[2,-9.8],[-1.6,-9.8]],['sieges',[-4.2,-7]],['affichage',[-4.6,-9.9]]);};
// 133 : trois piles de valises, trois manières d'y aller (rebond, tunnel, escalator)
M[133]={lieu:26,L:[6.2,10.65],s:5,t:'nnmnb',c:['valises','piles de valises','pile de valises','toutes les']};
P[133]=()=>{boite(-3.8,-6.6,3.6,3.4);z('trou',4.8,1.4,1);z('trou',-3.8,-5.8,1);m(3.2,-4.2,.35,4.6);m(-2.2,-.6,4,.35);pts(['valises',[-3.8,-7.4],[4.8,-4.6],[-2.2,-2]],['guichet',[1.4,-9.8]],['mamie',[1.4,-1]],['sodas',[.6,-6]],['sieges',[-3.8,1.8]],['velo',[1,-2.4]],['poubelle',[5.2,-8.6]]);};
// 134 : la rame tourne ; il faut passer entre deux wagons pour atteindre la station du milieu
M[134]={lieu:26,L:[6.4,10.85],s:2,t:'nm'};
P[134]=()=>{C().tr=[0,-3.6,4.1];for(let i=0;i<3;i++)o(i?'wagon':'loco',0,-3.6,i*.42);boite(0,-3.6,4.8,4.6,{s:[-1,2.1]});pts(['sodas',[.4,-3.4],[-.6,-5]],['valises',[-1.6,-4.4],[1.6,-2.4]],['guichet',[1.1,-5.2]],['affichage',[.2,-1.9]],['valises',[1.6,-4]],['mamie',[-3,2],[2.4,1.8],[0,-9],[-5.4,-7.4],[5.4,-7.4]],['sieges',[-4.8,-10],[4.8,-10]]);};
// 135 : un seul tir, deux tunnels à la suite
M[135]={lieu:26,L:[6.4,10.85],s:1,t:'n',l:2};
P[135]=()=>{m(0,-1.4,12.8,.35);z('trou',-4.6,2.4,1);z('trou',-4.8,-3,1);z('trou',-4.8,-8.6,2);z('trou',2.6,-5,2);z('trou',4.8,1.6,3);z('trou',5.2,-9.9,3);boite(4.8,-9.2,2.8,2.7);m(-2.6,-5.8,.35,8.4);chem('sodas',[[2.6,-6.6],[-.6,-7.6]],2.2);pts(['valises',[4.4,-5.2],[1,-4],[1.2,-8.6],[4.8,-6.8],[-1,-5.8]],['guichet',[1.8,-9.8]],['mamie',[4.2,-8.7]],['affichage',[2.8,-3]],['velo',[-1.4,-9.4,1.57]],['mamie',[-1.2,.6],[1.8,.4]],['poubelle',[-4.8,-5.8]],['portique',[5.6,-3,1.57]]);};
// ---------- 28 Forêt enchantée : haies, ruches, pelote ----------
// 136 : la pelote ; le bosquet des vases est à éviter, celui des nains à encercler
M[136]={lieu:27,L:[6.2,10.65],s:3,t:'nnb',l:1.4};
P[136]=()=>{z('laine',1.2,6.6);an(['nain','citrouille'],2.4,-1.8,1.6,8);pts(['fontaine',[2.4,-1.8]],['tresor',[2.4,-5.4]],['mamie',[-1.8,-1.4],[-1.4,-3.4],[-3.4,-.6]],['sapin',[-4.8,-6.6],[5.2,-7.6],[-4.8,2.6]],['ruche',[-3.2,-7.4]],['cristaux',[-1.2,-8.4],[-4.6,-9.2]],['foin',[.6,-9.4]]);};
// 137 : l'escargot ; la rampe droite de la haie mène au coeur
M[137]={lieu:27,L:[6.2,10.65],s:3,t:'nmm',l:-4};
P[137]=()=>{m(-2.9,-.5,.35,9.4);m(1.2,4,8.2,.35);m(5.05,-1.6,.35,11);m(0,-9,1.2,.35);m(.1,1,3.8,.35);m(2.1,-2.7,.35,7.5);pts(['ruche',[-1.2,-3]],['cristaux',[-1.6,-1],[.6,-1],[-1.6,-4.6],[.9,-4.8]],['tresor',[.5,-3],[-.4,-5.6]],['nain',[-.4,-.2]],['ruche',[1,-1.9]],['fontaine',[3.6,-8]],['citrouille',[3.6,-5],[3.6,-2],[3.6,1]],['mamie',[3.6,-3.6]],['sapin',[-4.8,-9.6]],['foin',[2,2.6]]);};
// 138 : quatre nains, quatre niches tournées autrement
M[138]={lieu:27,L:[6.4,10.85],s:6,t:'nnbnmn',c:['nain','nains','nain','tous les']};
P[138]=()=>{m(-4.8,-2.2,3.2,.35);m(4.7,-2.6,3.4,.35);m(-1.2,-8.6,2.8,.35);m(-2.6,-7.4,.35,2.8);pts(['nain',[-5,-3.4],[5,-4],[-1.4,-7.4]],['ruche',[1,-1.2]],['mamie',[1.8,-6.4]],['citrouille',[4.6,1.6],[-4.8,-9.4]],['cristaux',[4.8,-8.6]],['foin',[-1,2]]);};
// 139 : Bidouchon dort dans les brouettes ; une ruche bien placée le déloge
M[139]={lieu:27,L:[6.4,10.85],s:2,t:'nm',l:-1.4};
P[139]=()=>{m(-3.4,-2.6,.35,5);m(3.2,-6.2,.35,5);chat('brouette',-4.8,-3.4);chat('brouette',4.8,-6.8);chat('brouette',0,-9.2,1.57);pts(['ruche',[-4.8,-.9],[4.8,-4.2],[-2.2,-8.6]],['citrouille',[-1.4,-1],[1.2,-3]],['nain',[-1.6,-4.6],[1.2,-6.4]],['mamie',[.2,-.6],[1.8,-8.2]],['fontaine',[4.4,.4]],['tresor',[5,-9.6]],['cristaux',[-4.9,-6.4]],['sapin',[-5,2.6]]);};
// 140 : une seule saucisse, un canon caché derrière la haie
M[140]={lieu:27,L:[6.4,11.05],s:1,t:'b',l:3.4,p:-1};
P[140]=()=>{m(1.4,2.2,.35,5);m(0,-.4,12.8,.35);z('canon',-.2,3.4,-1.04);z('trou',-5.2,.45,1);z('trou',4.8,-3,1);chem('ruche',[[3.8,-5],[1.6,-6.6],[-1,-7],[-3.6,-6]],2.35);pts(['tresor',[5.2,-6],[.2,-5.2],[-4.8,-7.8]],['cristaux',[2.6,-8],[-2.2,-8.6],[-2.2,-4.8]],['nain',[.4,-8.8]],['fontaine',[-4.8,-3.6]],['mamie',[4.6,0],[3.8,1.8]],['citrouille',[-1,-2.4]],['foin',[4.6,-9.8]]);};
// ---------- 29 Usine à saucisses : tapis dans tous les sens ----------
// 141 : le tapis de travers décale tout ; viser à côté de la porte
M[141]={lieu:28,L:[6.2,10.65],s:3,t:'nnn'};
P[141]=()=>{z('tapis',0,1.6,12.4,2.6,7,0);z('tapis',0,-1.4,12.4,2.6,-7,0);perce(-3.4,-6.2,6.2,[-2.4,2.1]);pts(['cocotte',[.4,-7],[2.8,-7.6]],['conserves',[-4.6,-5.4],[-1.2,-8.8],[3.2,-5.4]],['ordi',[1,-5.2],[4.4,-9.8]],['bidons',[-4.4,-7.8],[.8,-9.4]],['malle',[2.4,-9.4]],['mamie',[0,-2.6],[2.6,-2.4],[-4.8,-2.4]],['casseroles',[5,3.4]],['four',[-5,-9.6]]);};
// 142 : la merguez se pose sur le tapis, qui l'emmène dans la chaufferie
M[142]={lieu:28,L:[6.2,10.65],s:2,t:'mn',l:3};
P[142]=()=>{boite(-1.4,-5.4,6,5.6,{s:[-1.6,2.1]});z('tapis',1.4,1.2,7,2,-6,0);z('tapis',-3,-1.6,2,4.6,0,-6);an(['conserves','ordi','casseroles'],-1.4,-5.4,1.9,6,{d:-130,f:170});pts(['cocotte',[-1.2,-5.4]],['mamie',[.6,-1],[3.2,-.8],[-4.8,1.8]],['four',[4.6,-4]],['bidons',[4.6,-6.6]],['malle',[4.6,-9]],['casseroles',[-5.2,-8.8]]);};
// 143 : trois piles de conserves au bout de trois chaînes
M[143]={lieu:28,L:[6.4,10.85],s:5,t:'nnmnb',c:['conserves','piles de conserves','pile de conserves','toutes les'],l:-2};
P[143]=()=>{z('tapis',4.8,-1,2.4,9,0,-6);m(3.3,-2,.35,7);m(4.85,-8.6,3.1,.35);m(-1.6,-4.4,4.6,.35);z('tapis',-1.6,-6,4.6,2,-6,0);m(-4.6,.4,3.6,.35);pts(['conserves',[4.8,-7.2],[-.6,-5.6],[-5,-1]],['cocotte',[.6,-1.6],[-4.8,-8.6]],['mamie',[1.8,-7]],['ordi',[0,-9.9]],['bidons',[-3.6,2.6]],['four',[1.4,1.6]]);};
// 144 : le tri ; un tapis pousse vers le bon tunnel, l'autre vers le mauvais
M[144]={lieu:28,L:[6.4,10.85],s:3,t:'nbn'};
P[144]=()=>{m(0,-2.4,12.8,.35);z('tapis',-3.2,.4,6.2,1.9,-5,0);z('tapis',3.2,.4,6.2,1.9,5,0);z('trou',-5.6,.4,1);z('trou',2.8,-4.2,1);z('trou',5.6,.4,2);z('trou',-4.8,-4.2,2);m(-1.6,-6.6,.35,8.2);pts(['cocotte',[2.8,-6],[4.8,-7.6],[1,-7.6]],['conserves',[.2,-4.6],[5.2,-4.8],[3,-8.2]],['ordi',[3,-9.9],[.2,-9.8]],['malle',[5.2,-9.4]],['four',[.2,-6]],['mamie',[-4.6,-6.4],[-3,-7.6],[-1,1.8]],['bidons',[-5,-9.4]]);};
// 145 : un seul tir, trois canons à la suite
M[145]={lieu:28,L:[6.4,11.05],s:1,t:'m',l:-3.6};
P[145]=()=>{m(-1.2,2.4,.35,6);perce(-.8,-6.4,6.4,[5.1,2.2]);z('canon',-4.6,1,1.2);m(2.2,-5.8,.35,5.2);z('canon',5.1,2.6,0);z('canon',5.1,-9.4,-1.45);z('tapis',5.1,-3.6,2,5,0,-5);an(['conserves','ordi','casseroles','cocotte'],-2.6,-6.6,2,8,{d:-80,f:235});pts(['cocotte',[-2.6,-6.6]],['mamie',[1.6,3.4],[2.4,.6],[-3.2,-2.4]],['malle',[.6,-2.8]],['bidons',[-5.4,-3]],['four',[-5.4,-10.2]]);};
// ---------- 30 Banquise : tout glisse, il faut doser ----------
// 146 : tir très doux ; trop fort, la saucisse dépasse l'iglou et file chez Mémé
M[146]={lieu:29,L:[6.2,10.65],s:3,t:'nnn'};
P[146]=()=>{z('glace',0,-2.6,12.4,16);boite(-2.4,-3.6,4.6,4.4,{s:[-1.1,2.1]});pts(['popcorn',[-2.2,-3.4]],['bonhomme',[-4,-2.4],[-4,-4.8]],['raclette',[-2,-5]],['cadeaux',[-2,-2]],['sapin',[4.8,2],[-5,1.8]],['tresor',[-.9,-4.9]],['mamie',[1.8,-6.8],[4.2,-6.2],[-1,-8.2],[3.4,-1.2]],['igloo',[4.4,-9]],['luge',[-4.6,-8.6]]);};
// 147 : l'iglou bouche l'entrée ; le boudin d'abord, la suite passe mieux
M[147]={lieu:29,L:[6.2,10.65],s:3,t:'bnn',l:2.4};
P[147]=()=>{z('glace',0,-5.6,12,9);perce(-1.2,-6.2,6.2,[-2,2.7]);o('igloo',-2,-3.2);pts(['popcorn',[-4.6,-5.2],[.6,-5.6],[3.2,-7]],['raclette',[-2.2,-6.4],[4.6,-5]],['bonhomme',[1.6,-8.2],[-3.8,-7.6]],['cadeaux',[-1.2,-8.8],[4.8,-8.8]],['tresor',[1.8,-9.8]],['skis',[3.4,-3]],['mamie',[1.4,.6],[-4.6,.8]],['sapin',[-5,-9.6]]);};
// 148 : trois bonshommes de neige sur la glace, derrière l'eau
M[148]={lieu:29,L:[6.4,10.85],s:6,t:'nnbnmn',c:['bonhomme','bonshommes','bonhomme','tous les'],l:-3};
P[148]=()=>{z('eau',0,.2,12.8,2);z('glace',0,-5.4,12.8,9);m(.2,-3.6,.35,4.6);m(-3.6,-6.4,3.6,.35);m(4.5,-5.8,3.4,.35);pts(['bonhomme',[4.4,-7.2],[-4,-8],[-1.4,-3]],['popcorn',[4.4,-2.6]],['mamie',[.6,-7.4],[-4.4,-3.4]],['sapin',[2.4,2.6],[-5,-9.8]],['luge',[1,-9.6,.4]],['cadeaux',[5,-10]]);};
// 149 : blizzard ; le vent rabat la saucisse derrière le mur
M[149]={lieu:29,L:[6.4,10.85],s:3,t:'nnm',l:-2.4};
P[149]=()=>{m(-1.4,-2,.35,9);z('vent',-3.9,-6,5,6,16,-2);z('glace',2.6,-5,7.4,8);m(2.6,1,7.4,.35);m(3.2,-2.6,3.2,.35);pts(['popcorn',[2.6,-5.4],[4.6,-7.4]],['raclette',[4.8,-4.6],[.8,-5.8]],['bonhomme',[1.2,-3.6],[2.6,-7.8],[4.8,-1]],['cadeaux',[1.6,-.6],[5,-9.6]],['tresor',[3,-9.9]],['mamie',[-4.6,-7.8],[-2.6,-9.6],[2.8,3]],['skis',[-4.8,-3,1.57]],['sapin',[-4.8,1]]);};
// 150 : un seul tir ; canon, long glissement et chaîne de pop-corn
M[150]={lieu:29,L:[6.4,11.05],s:1,t:'n'};
P[150]=()=>{z('glace',0,-4.6,12.8,12);z('canon',4.8,3,-1.571);z('canon',-5.1,3,0);m(-2,-1.4,.35,7.6);m(-3,.9,2.2,.35);m(1.6,-3.4,6.9,.35);chem('popcorn',[[-4.6,-6.2],[-1,-7.4],[4.4,-6.6]],3);pts(['raclette',[-4.6,-8.6],[2,-8.6]],['bonhomme',[-3,-5],[-.6,-9],[4.8,-5]],['tresor',[-2.4,-10],[4.8,-9.2]],['igloo',[2.2,-1.2]],['mamie',[.4,-.4],[-.6,2.4],[4.4,-.6]],['skis',[0,-4.4]],['luge',[-3,-3.4]],['cadeaux',[.8,-5]]);};
// ---------- 31 Manoir hanté : passages secrets et grands meubles ----------
// 151 : la bibliothèque tombe en dominos, mais seulement si on la prend par le bon bout
M[151]={lieu:30,L:[6.2,10.65],s:3,t:'nnn',l:3.4};
P[151]=()=>{m(-2.4,-2,.35,8);m(1.4,-7,8,.35);chem('biblio',[[-4.2,-4],[-4.2,-6],[-2.4,-8.4],[3.4,-8.8]],1.5);pts(['chandelier',[-5.6,-1],[-5.6,-4],[-2.8,-6.8],[0,-10.1],[5.4,-10]],['armure',[-5.2,-8.6],[2.4,-10.1]],['trone',[5.2,-8.2]],['squelette',[-.6,-2],[4.8,-4]],['mamie',[.8,-.4],[2.2,-3],[-3.2,1.2],[-5.4,.6]],['citrouille',[4.8,1]]);};
// 152 : trois portes ; derrière deux d'entre elles, des vases
M[152]={lieu:30,L:[6.4,10.85],s:2,t:'nm'};
P[152]=()=>{perce(-1.6,-6.4,6.4,[-4.2,1.8],[0,1.8],[4.2,1.8]);m(-2.1,-6.3,.35,9.1);m(2.1,-6.3,.35,9.1);o('porte',-4.2,-1.6);o('porte',0,-1.6);o('porte',4.2,-1.6);pts(['mamie',[-4.2,-3.6],[-3.4,-5.4],[-5,-7.2],[0,-3.6],[-.8,-6]],['poudre',[4.2,-4.4],[4.2,-7.6]],['armure',[3,-3.4],[5.6,-5]],['sarcophage',[5.5,-8.2],[3,-6.4]],['tresor',[3.2,-9.8],[5.2,-10.1]],['chandelier',[3,-8.4]],['squelette',[.8,-9.4],[-4.2,-9.6]],['citrouille',[-2,1.4],[4.8,2.6]]);};
// 153 : trois armures dans les couloirs
M[153]={lieu:30,L:[6.4,10.85],s:5,t:'nmnbn',c:['armure','armures','armure','toutes les'],l:3};
P[153]=()=>{m(-3.4,-.8,.35,5.4);m(.4,-4.8,7.9,.35);m(4.2,-1.4,.35,4);z('trou',-5,3.6,1);z('trou',4.6,-7.4,1);pts(['armure',[-5,-4.6],[5.5,-1],[-1.4,-7]],['biblio',[2.2,-7,1.57]],['chandelier',[4.6,-9.8]],['mamie',[-.6,-2.6],[-4.6,-7.8]],['citrouille',[2,1.4]],['squelette',[2,-9.4]],['miroir',[-2,-10.2]]);};
// 154 : tunnels ; la même couleur ne mène pas toujours où l'on croit
M[154]={lieu:30,L:[6.4,11.05],s:3,t:'nnb',l:-1.4};
P[154]=()=>{boite(-3.8,-7.6,4.2,4.4);boite(3.8,-7.6,4.2,4.4);boite(3.6,-1.6,3.6,3.2);z('trou',-5,2.4,1);z('trou',3.8,-6.4,1);z('trou',4.8,3.4,2);z('trou',3.6,-.7,2);z('trou',0,-4,3);z('trou',-3.8,-6.4,3);pts(['poudre',[-3.8,-8]],['tresor',[-2.6,-9.2],[-5,-9.2]],['armure',[-5.3,-7.4],[-2.3,-7.4]],['chandelier',[-3.8,-9.3]],['mamie',[3.2,-8.4],[4.6,-8.8],[3.6,-2.5],[-1.4,-1.6],[1,-1.4]],['squelette',[-4.8,-1.8]],['trone',[0,-9.8]],['citrouille',[0,-7]]);};
// 155 : un seul tir ; il faut que l'horloge tombe du bon côté
M[155]={lieu:30,L:[6.4,11.05],s:1,t:'b',l:-3};
P[155]=()=>{z('canon',4.6,2.4,-.75);z('trou',-5,-1.6,1);z('trou',4.6,-3.4,1);m(1.4,-1.6,10.2,.35);m(2.2,-5,.35,6.5);chem('biblio',[[4.2,-5.4],[4.2,-8.2],[1.4,-9.4],[-4.6,-8.6]],1.5);pts(['poudre',[-2.4,-7]],['tresor',[-4.4,-7],[-.2,-7.4]],['armure',[-2.4,-5],[.6,-5.8]],['chandelier',[5.6,-6],[2.6,-10.4],[-1.6,-10.4]],['trone',[-5.4,-10.2]],['mamie',[-1,0],[1.6,1.4],[-4.6,-4.4]],['squelette',[0,-3]],['sarcophage',[5.6,-10,0]]);};
// ---------- 32 Repaire de Bidouchon : le bouquet final ----------
// 156 : trois cachettes, une seule mèche, une porte étroite
M[156]={lieu:31,L:[6.4,10.85],s:2,t:'nm'};
P[156]=()=>{perce(-3.6,-6.4,6.4,[4,2.1]);m(-3.2,-1.2,.35,4.4);chat('coffre',2,-6);chat('coffre',-1.6,-7.6);chat('coffre',-4.8,-6);o('poudre',3.4,-6.8);o('poudre',.4,-7);o('poudre',-3,-6.4);pts(['tresor',[-4.8,-8.6],[1.6,-9]],['malle',[4.8,-9.4],[-1.6,-9.8]],['trone',[-3.4,-10]],['canards',[.4,-1],[-4.8,2]],['mamie',[1.4,-2],[4.9,.6],[-1.4,.8]],['cubes',[-5,-1.6]]);};
// 157 : la chatière, puis le grand coffre
M[157]={lieu:31,L:[6.4,10.85],s:2,t:'bn',l:4.2,p:-1};
P[157]=()=>{boite(-2.2,-5.6,7.2,6.8,{e:[-2,2.1]});m(3.4,-4.4,.35,5.4);z('canon',4.9,-7.6,-1.571);z('tapis',4.9,-3,2,7,0,-4);pts(['poudre',[-1.8,-7.4],[-4.2,-6.2],[-2.4,-3.8]],['tresor',[-3.8,-8],[.2,-6],[-4.8,-3.4]],['malle',[-.2,-8.2],[-.4,-3.2]],['trone',[-2.4,-5.6]],['mamie',[2.4,-1.4],[0,.2],[-3,1]],['canards',[-5.2,2.4]],['cubes',[1.4,2.2]]);};
// 158 : il faut tout casser, sauf les vases
M[158]={lieu:31,L:[6.4,11.05],s:5,t:'nbnmn',c:['*','objets','objet']};
P[158]=()=>{m(-3,-1.6,.35,4.6);m(3.2,-5.4,.35,4.6);z('trou',5,1.8,1);z('trou',-4.8,-8.4,1);pts(['tresor',[-4.8,-1.8],[4.8,-5.4]],['malle',[-1.4,-6]],['trone',[.6,-9.8]],['canards',[1.2,-1.4]],['cubes',[-4.8,-6]],['mamie',[-1.4,-2.8],[1.4,-5]],['seau',[0,1.2]]);};
// 159 : pelote, tapis et chat
M[159]={lieu:31,L:[6.6,11.25],s:2,t:'nn',l:2};
P[159]=()=>{z('laine',1.8,7.2);z('tapis',-4.6,0,2.4,9,0,-5);m(-3,-.6,.35,6.4);an(['canards','cubes','massues'],1.8,-2.6,2.5,8,{d:15,f:345});pts(['trone',[1.8,-2.6]],['tresor',[-4.8,-7.6],[-1.4,-8.4]],['poudre',[-3.2,-8.2]],['malle',[1.4,-9.4],[-4.6,-10.2]],['mamie',[4.8,-4.4],[-.6,-5.8],[-.8,1.6]],['cubes',[5.2,-8.4]]);chat('coffre',4,-7);};
// 160 : la salle du trône de Bidouchon
M[160]={lieu:31,L:[6.8,11.85],s:4,t:'nbmn'};
P[160]=()=>{boite(0,-6.6,6.6,6.2,{s:[-1.8,2.1]});z('trou',-5.6,3,1);z('trou',1.8,-4.4,1);z('canon',5.4,1.6,-.02);z('canon',5.4,-9.6,-2.2);z('tapis',-5.4,-4.4,2,8,0,-5);o('montee',0,-7.4);pts(['poudre',[-2.6,-9],[2.6,-9],[-2.6,-5.6]],['trone',[2.5,-6.6]],['tresor',[-5.4,-10.4],[0,-10.9],[5.2,-6.2],[2.7,-10.9]],['malle',[5.4,-3.4]],['mamie',[0,-1.8],[2.4,-1.6],[-3.4,1],[.6,2]],['canards',[3.6,3.4]],['cubes',[-3.4,-11]],['seau',[2.2,.2]]);chat('coffre',-5.4,-1.2);};
return M;};
