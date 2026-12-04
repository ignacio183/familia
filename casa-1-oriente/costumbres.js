/* «Así se vivía»: la casa de patios y las costumbres chilenas que se ven en la casa.
   El contexto es general (historia de la vida doméstica en Chile); lo propio de la casa sale de los recuerdos de Marcelo.
   Las palabras clave de cada pieza abren una ficha dentro de la página, nunca un buscador. */
(function(){
const SITE="https://claude.ai/artifact/H6KUVyEQdHxB19tqABf1Zw";
const C=[
{id:"carnivora",kind:"obj",rooms:["27 y 28"],
 terms:{es:["planta carnívora"],en:["carnivorous plant"],fr:["plante carnivore"]},
 es:["Plantas carnívoras","Son plantas que atrapan insectos con sus hojas, adaptadas a suelos pobres en nitrógeno. En la terraza de la abuela Elena convivían con cactus y canarios, como parte de sus cultivos de macetas. En el relato de Marcelo es solo una planta más de la terraza."],
 en:["Carnivorous plants","These plants trap insects with their leaves, adapted to soils poor in nitrogen. On grandmother Elena’s terrace they grew alongside cacti and canaries, among her potted plants. In Marcelo’s account it is simply one more plant on the terrace."],
 fr:["Plantes carnivores","Ce sont des plantes qui capturent les insectes avec leurs feuilles, adaptées aux sols pauvres en azote. Sur la terrasse de la grand-mère Elena, elles vivaient avec des cactus et des canaris, parmi ses plantes en pots. Dans le récit de Marcelo, ce n’est qu’une plante de plus sur la terrasse."]},
{id:"estrelitzia",kind:"obj",rooms:["1"],
 terms:{es:["estrelitzia"],en:["strelitzia"],fr:["strelitzia"]},
 es:["Estrelitzia","Flor anaranjada originaria de Sudáfrica, con forma de ave: de ahí que en la casa los niños la llamaran «flor del barco» o «del pájaro». Por eso se le conoce también como ave del paraíso."],
 en:["Strelitzia","An orange flower native to South Africa, shaped like a bird: that is why the children called it the «boat flower» or «bird flower». It is also known as bird of paradise."],
 fr:["Strelitzia","Fleur orangée originaire d’Afrique du Sud, en forme d’oiseau : c’est pourquoi les enfants l’appelaient « fleur du bateau » ou « de l’oiseau ». On la connaît aussi sous le nom d’oiseau de paradis."]},
{id:"buganvilia",kind:"obj",rooms:["1","5","6","17, 18 y 19"],
 terms:{es:["buganvilia","buganvilia"],en:["bougainvillea"],fr:["bougainvillée"]},
 es:["Buganvilia","Trepadora originaria de Sudamérica. Lo que parecen pétalos son brácteas de colores vivos, como el fucsia o el naranjo, que rodean flores pequeñas. Es muy común en los muros y las plazas de Talca."],
 en:["Bougainvillea","A climbing plant native to South America. What look like petals are brightly coloured bracts around small flowers. It was very common on the walls and squares of Talca."],
 fr:["Bougainvillée","Plante grimpante originaire d’Amérique du Sud. Ce qui ressemble à des pétales sont des bractées colorées qui entourent de petites fleurs. Très répandue sur les murs et les places de Talca."]},
{id:"retamo",kind:"obj",rooms:["17, 18 y 19"],
 terms:{es:["retamo"],en:["broom"],fr:["genêt"]},
 es:["Retamo","Arbusto de flores amarillas y ramas verdes, muy común en el campo chileno. Marcelo lo asocia a la polinización que le enseñó el hermano Alfredo, y de ahí nació su afición por las ciencias."],
 en:["Broom","A shrub with yellow flowers and green branches, very common in the Chilean countryside. Marcelo links it to the pollination that brother Alfredo taught him, which is where his love of science began."],
 fr:["Genêt","Arbuste aux fleurs jaunes et aux rameaux verts, très courant à la campagne chilienne. Marcelo le rattache à la pollinisation que lui enseigna le frère Alfredo, et c’est de là que naquit son goût pour les sciences."]},
{id:"jazmin",kind:"obj",rooms:["16","27 y 28"],
 terms:{es:["jazmín de España","florcita blanca"],en:["Spanish jasmine","jasmine"],fr:["jasmin d’Espagne","jasmin"]},
 es:["Jazmín de España","Arbusto trepador de flores blancas y muy perfumadas, que florece en primavera. Marcelo lo asociaba al mes de María, cuando se rezaba con flores blancas."],
 en:["Spanish jasmine","A climbing shrub with white, very fragrant flowers that bloom in spring. Marcelo linked it to the month of Mary, when people prayed with white flowers."],
 fr:["Jasmin d’Espagne","Arbuste grimpant aux fleurs blanches très parfumées, qui fleurissent au printemps. Marcelo l’associait au mois de Marie, quand on priait avec des fleurs blanches."]},
{id:"frutales",kind:"obj",rooms:["17, 18 y 19"],
 terms:{es:["limoneros","palto"],en:["lemon trees","avocado"],fr:["citronniers","avocatier"]},
 es:["Limoneros y palto","Árboles frutales que daban sombra y fruta en el patio principal. El palto es el aguacate, que en Chile se llama palta. Un árbol así, plantado en el patio, era parte de la vida diaria de la casa."],
 en:["Lemon trees and avocado","Fruit trees that gave shade and fruit in the main patio. The palto is the avocado, which Chileans call palta. Trees like these, planted in the patio, were part of the house’s daily life."],
 fr:["Citronniers et avocatier","Arbres fruitiers qui donnaient ombre et fruits dans le patio principal. Le palto est l’avocatier, appelé palta au Chili. De tels arbres, plantés dans le patio, faisaient partie de la vie quotidienne de la maison."]},
{id:"cactus",kind:"obj",rooms:["27 y 28"],
 terms:{es:["cactus","canarios","diucas"],en:["cacti","canaries","diucas"],fr:["cactus","canaris","diucas"]},
 es:["Cactus, canarios y diucas","Los cactus son plantas de tierra seca. Los canarios son pájaros cantores, y las diucas, pequeños pájaros del campo chileno, de plumaje gris. En la terraza de la abuela convivían los tres."],
 en:["Cacti, canaries and diucas","Cacti are plants of dry ground. Canaries are songbirds, and diucas are small Chilean countryside finches with grey plumage. On grandmother’s terrace the three lived together."],
 fr:["Cactus, canaris et diucas","Les cactus sont des plantes des terres sèches. Les canaris sont des oiseaux chanteurs, et les diucas de petits passereaux de la campagne chilienne au plumage gris. Sur la terrasse de la grand-mère, les trois cohabitaient."]},
{id:"servel",kind:"obj",rooms:["7, 8 y 9"],
 terms:{es:["Servel"],en:["Servel"],fr:["Servel"]},
 es:["Servel","Marca chilena de refrigeradores a gas, de los primeros que llegaron a las casas de Talca. Funcionaban sin electricidad, con una llama. Más tarde llegó uno que hacía hielo, una novedad para todos."],
 en:["Servel","A Chilean brand of gas refrigerators, among the first to reach Talca homes. They ran on a flame instead of electricity. Later came one that made its own ice, a novelty for everyone."],
 fr:["Servel","Marque chilienne de réfrigérateurs à gaz, parmi les premiers arrivés dans les maisons de Talca. Ils fonctionnaient à la flamme, sans électricité. Plus tard arriva un appareil qui fabriquait de la glace, une nouveauté pour tous."]},
{id:"rca",kind:"obj",rooms:["2"],
 terms:{es:["RCA Victor","tocadiscos"],en:["RCA Victor","record player"],fr:["RCA Victor","tourne-disque"]},
 es:["RCA Victor","Marca estadounidense de radios y tocadiscos. Su tocadiscos de la casa servía para los frágiles discos de 78 revoluciones por minuto, de pizarra, que se rompían con facilidad."],
 en:["RCA Victor","An American brand of radios and record players. The house’s machine played the fragile 78 rpm discs, made of shellac, which broke easily."],
 fr:["RCA Victor","Marque américaine de radios et de tourne-disques. Celui de la maison lisait les fragiles disques 78 tours, en gomme-laque, qui se brisaient facilement."]},
{id:"pontiac",kind:"obj",rooms:["15"],
 terms:{es:["Pontiac"],en:["Pontiac"],fr:["Pontiac"]},
 es:["Pontiac","Marca de automóviles estadounidense, de la familia General Motors. El Pontiac verde de los años cuarenta era el del garage, y lo manejaba el chofer Bobadilla."],
 en:["Pontiac","An American car make, part of General Motors. The green Pontiac of the 1940s was kept in the garage, and the driver Bobadilla looked after it."],
 fr:["Pontiac","Marque automobile américaine, rattachée à General Motors. La Pontiac verte des années quarante était gardée au garage, et le chauffeur Bobadilla s’en occupait."]},
{id:"revistas",kind:"obj",rooms:["29"],
 terms:{es:["El Peneca","Billiken","Pulgarcito","Mandrake","Príncipe Valiente"],en:["El Peneca","Billiken","Pulgarcito","Mandrake","Prince Valiant"],fr:["El Peneca","Billiken","Pulgarcito","Mandrake","Prince Valiant"]},
 es:["Revistas infantiles","El Peneca, Billiken, Pulgarcito, Mandrake el Mago y El Príncipe Valiente eran revistas de cómics y cuentos que llegaban cada semana. Marcelo las guardaba en el clóset de la pieza de Mario y Pablo, su gran tesoro."],
 en:["Children’s magazines","El Peneca, Billiken, Pulgarcito, Mandrake the Magician and Prince Valiant were comic and story magazines that arrived every week. Marcelo kept them in the wardrobe of Mario and Pablo’s room, his great treasure."],
 fr:["Revues pour enfants","El Peneca, Billiken, Pulgarcito, Mandrake le Magicien et Prince Vaillant étaient des revues de bandes dessinées et de contes qui arrivaient chaque semaine. Marcelo les gardait dans l’armoire de la chambre de Mario et Pablo, son grand trésor."]},
{id:"monteserin",kind:"obj",rooms:["3 y 4"],
 terms:{es:["Monteserín"],en:["Monteserín"],fr:["Monteserín"]},
 es:["Monteserín","Pintor español, según Marcelo, autor de los retratos de sus padres que colgaban en la biblioteca. Según él, las obras de la casa eran de gusto más bien clásico."],
 en:["Monteserín","A Spanish painter, according to Marcelo, who made the portraits of his parents that hung in the library. In his view, the house’s paintings had a rather classical taste."],
 fr:["Monteserín","Peintre espagnol, selon Marcelo, auteur des portraits de ses parents accrochés dans la bibliothèque. Selon lui, les tableaux de la maison avaient un goût plutôt classique."]},
{id:"patios",rooms:["16","17, 18 y 19","22 y 23"],site:"#talca",
 terms:{es:["patio largo","patio principal","patio del fondo","patios"],en:["long patio","main patio","back patio","patios","courtyard"],fr:["long patio","patio principal","patio du fond","patios"]},
 es:["La casa de patios","Desde la Colonia, la casa chilena de ciudad se ordenaba en patios sucesivos: el primero, con las piezas de recibir; el segundo, para la vida de la familia; y al fondo, el traspatio de servicio, con cocina, bodegas y gallinero. La casa de 1 Oriente es de 1929, pero conserva ese orden: antejardín, patio largo, patio principal y patio del fondo."],
 en:["The courtyard house","Since colonial times, the Chilean town house was arranged in successive patios: the first with the reception rooms, the second for family life, and at the back the service yard, with kitchen, storerooms and henhouse. The house on 1 Oriente dates from 1929 but keeps that order: front garden, long patio, main patio and back patio."],
 fr:["La maison à patios","Depuis l’époque coloniale, la maison de ville chilienne s’organisait en patios successifs : le premier avec les pièces de réception, le deuxième pour la vie de famille, et au fond la cour de service, avec cuisine, celliers et poulailler. La maison de la 1 Oriente date de 1929 mais garde cet ordre : jardin de devant, long patio, patio principal et patio du fond."]},
{id:"corredor",rooms:["17, 18 y 19"],
 terms:{es:["corredor de tejas","corredor","tejas"],en:["tiled corridor","corridor","tiles"],fr:["galerie couverte","tuiles"]},
 es:["Corredores, tejas y pilares","El corredor de tejas sobre pilares de madera, abierto al patio, era el lugar de la sombra, la siesta y la conversación en las casas chilenas antiguas. En 1 Oriente sobrevivía uno con cuatro columnas de madera, que según Marcelo quizás venían de la casa que hubo antes en el sitio."],
 en:["Corridors, tiles and pillars","The tiled corridor on wooden pillars, open to the patio, was the place for shade, siesta and conversation in old Chilean houses. At 1 Oriente one survived, with four wooden columns that Marcelo thinks may have come from the house that stood there before."],
 fr:["Galeries, tuiles et piliers","La galerie couverte de tuiles sur piliers de bois, ouverte sur le patio, était dans les vieilles maisons chiliennes le lieu de l’ombre, de la sieste et de la conversation. À la 1 Oriente, il en restait une à quatre colonnes de bois, qui venaient peut-être, selon Marcelo, de la maison qui occupait le terrain auparavant."]},
{id:"terremoto",rooms:["27 y 28","24","2"],site:"#talca",
 terms:{es:["terremoto"],en:["earthquake"],fr:["tremblement de terre","séisme"]},
 es:["Después del terremoto","Talca ha sido sacudida muchas veces por la tierra, y el terremoto de 1928 obligó a reconstruir buena parte de la ciudad. Muchas casas nuevas de esos años mezclaron la tradición de patios con estilos que llegaban de Europa. En 1 Oriente se ven ojivas, vitrales, vigas a la vista y cielos muy altos, y la abuela dejaba un mecherito encendido «por si temblaba»."],
 en:["After the earthquake","Talca has been shaken by the earth many times, and the 1928 earthquake forced much of the town to be rebuilt. Many new houses of those years blended the courtyard tradition with styles arriving from Europe. At 1 Oriente there were pointed arches, stained glass, exposed beams and very high ceilings, and grandmother left a small lamp burning «in case there was a tremor»."],
 fr:["Après le tremblement de terre","Talca a été secouée bien des fois, et le séisme de 1928 obligea à reconstruire une grande partie de la ville. Beaucoup de maisons neuves de ces années-là mêlèrent la tradition des patios aux styles venus d’Europe. À la 1 Oriente, il y avait des ogives, des vitraux, des poutres apparentes et de très hauts plafonds, et la grand-mère laissait une petite lampe allumée « au cas où ça tremblerait »."]},
{id:"mate",rooms:["32"],
 terms:{es:["mate"],en:["mate"],fr:["maté","mate"]},
 es:["El mate","En el Chile colonial el mate era la bebida de todos los días, en el campo y en la ciudad, y se tomaba en ronda, pasando la calabaza y la bombilla de mano en mano. Siguió en muchas casas hasta bien entrado el siglo XX. En 1 Oriente, las niñitas y Marcelo tomaban mate en el juego de las visitas, junto al brasero."],
 en:["Mate","In colonial Chile mate was the everyday drink, in country and town alike, shared in a circle by passing the gourd and its metal straw from hand to hand. It lasted in many houses well into the twentieth century. At 1 Oriente, the little girls and Marcelo drank mate in their game of visits, beside the brazier."],
 fr:["Le maté","Dans le Chili colonial, le maté était la boisson de tous les jours, à la campagne comme en ville, partagé en cercle en se passant la calebasse et sa bombilla de main en main. Il resta dans bien des maisons jusque tard dans le XXe siècle. À la 1 Oriente, les petites et Marcelo buvaient le maté dans leur jeu des visites, près du brasero."]},
{id:"te",rooms:["6"],
 terms:{es:["el té","té a las cinco"],en:["tea"],fr:["thé"]},
 es:["El té de las cinco y la once","Con el siglo XIX llegó a Chile la costumbre inglesa del té, que fue ganándole terreno al mate y se volvió «la once», la comida de la tarde con pan, queso, mantequilla y dulces. En 1 Oriente, la mamá tomaba el té a las cinco en una mesita al fondo del comedor."],
 en:["Five o’clock tea and «la once»","In the nineteenth century the English habit of tea reached Chile, slowly gaining ground on mate and becoming «la once», the afternoon meal of bread, cheese, butter and sweets. At 1 Oriente, mother took her tea at five at a little table at the end of the dining room."],
 fr:["Le thé de cinq heures et « la once »","Au XIXe siècle, l’habitude anglaise du thé arriva au Chili, gagna peu à peu sur le maté et devint « la once », le repas de l’après-midi avec pain, fromage, beurre et douceurs. À la 1 Oriente, la mère prenait le thé à cinq heures à une petite table au fond de la salle à manger."]},
{id:"brasero",rooms:["31","36","32","12"],
 terms:{es:["brasero","braseritos","frailes","estufa a aserrín"],en:["brazier","braziers","friars"],fr:["brasero","braseros","moines"]},
 es:["Braseros y frailes","Antes de la calefacción, las casas se entibiaban con braseros de brasas, y alrededor de ellos se cosía, se conversaba y se jugaba. Los «frailes» eran armazones de madera y latón con un braserito dentro, para calentar las camas en las noches húmedas del invierno de Talca. En el comedor chico había además una estufa a aserrín."],
 en:["Braziers and «friars»","Before central heating, houses were warmed with braziers of embers, and around them people sewed, talked and played. The «frailes» («friars») were wood-and-brass frames holding a small brazier, used to warm the beds on damp Talca winter nights. The small dining room also had a sawdust stove."],
 fr:["Braseros et « moines »","Avant le chauffage, on tiédissait les maisons avec des braseros de braises, autour desquels on cousait, on bavardait et on jouait. Les « frailes » (« moines ») étaient des armatures de bois et de laiton contenant un petit brasero, pour chauffer les lits pendant les nuits humides de l’hiver à Talca. La petite salle à manger avait aussi un poêle à sciure."]},
{id:"mesdemaria",rooms:["27 y 28","16"],site:"#historias",
 terms:{es:["mes de María","rosario"],en:["month of Mary","rosary"],fr:["mois de Marie","rosaire","chapelet"]},
 es:["El mes de María","Del 8 de noviembre al 8 de diciembre, las familias chilenas rezaban cada tarde ante una imagen de la Virgen adornada con flores, sobre todo blancas, con cantos y velas. En 1 Oriente lo dirigía la abuela Elena en su oratorio, y Marcelo lo asociaba al perfume de una enredadera de florcita blanca del patio largo."],
 en:["The month of Mary","From 8 November to 8 December, Chilean families prayed every evening before an image of the Virgin decked with flowers, mostly white, with hymns and candles. At 1 Oriente grandmother Elena led it in her oratory, and Marcelo linked it with the scent of a small white-flowered creeper in the long patio."],
 fr:["Le mois de Marie","Du 8 novembre au 8 décembre, les familles chiliennes priaient chaque soir devant une image de la Vierge ornée de fleurs, surtout blanches, avec des chants et des bougies. À la 1 Oriente, la grand-mère Elena le dirigeait dans son oratoire, et Marcelo l’associait au parfum d’une liane à petites fleurs blanches du long patio."]},
{id:"sobremesa",rooms:["6"],site:"#historias",
 terms:{es:["empanadas","sobremesa"],en:["empanadas"],fr:["empanadas"]},
 es:["La sobremesa del sábado","El almuerzo largo de fin de semana, con empanadas, vino y conversación hasta media tarde, es una de las costumbres más chilenas. En 1 Oriente, los sábados las empanadas se hacían con la receta de la Adela Salinas, siempre en tandas de doce, y llegaban tíos, amigos y sacerdotes; la sobremesa duraba hasta las cuatro o cinco."],
 en:["The Saturday sobremesa","The long weekend lunch, with empanadas, wine and talk until mid-afternoon, is one of the most Chilean of customs. At 1 Oriente, Saturday’s empanadas followed Adela Salinas’s recipe, always in batches of twelve, and uncles, friends and priests came; the talk after the meal went on until four or five."],
 fr:["La sobremesa du samedi","Le long déjeuner du week-end, avec empanadas, vin et conversation jusqu’au milieu de l’après-midi, est l’une des coutumes les plus chiliennes. À la 1 Oriente, les empanadas du samedi suivaient la recette d’Adela Salinas, toujours par fournées de douze, et arrivaient oncles, amis et prêtres ; la sobremesa durait jusqu’à quatre ou cinq heures."]}
];
const UI={es:{e:"Así se vivía",h:"Costumbres de una casa chilena",p:"La casa de 1 Oriente guarda costumbres que venían de la Colonia y otras que trajo el siglo XX. Estas fichas dan el contexto general; lo propio de la casa sale de los recuerdos de Marcelo. Las palabras subrayadas en cada pieza abren estas mismas fichas.",room:"Ver en la casa: pieza",site:"En la web de Los Fernández de Talca",x:"Cerrar",more:"Leer la ficha completa"},
 en:{e:"How life was lived",h:"Customs of a Chilean house",p:"The house on 1 Oriente keeps customs that came down from colonial times and others brought by the twentieth century. These cards give the general background; what belongs to the house comes from Marcelo’s memories. The underlined words in each room open these same cards.",room:"See it in the house: room",site:"On the Fernández of Talca site",x:"Close",more:"Read the full card"},
 fr:{e:"Comment on vivait",h:"Coutumes d’une maison chilienne",p:"La maison de la 1 Oriente garde des coutumes venues de l’époque coloniale et d’autres apportées par le XXe siècle. Ces fiches donnent le contexte général ; ce qui est propre à la maison vient des souvenirs de Marcelo. Les mots soulignés dans chaque pièce ouvrent ces mêmes fiches.",room:"Voir dans la maison : pièce",site:"Sur le site des Fernández de Talca",x:"Fermer",more:"Lire la fiche complète"}};
const L=()=>UI[document.documentElement.lang]?document.documentElement.lang:"es";
function goRoom(n){try{const i=ROOMS.findIndex(r=>r.n===n);if(i>=0){show(i,true);document.getElementById("planos").scrollIntoView({behavior:"smooth"});if(matchMedia("(max-width:880px)").matches)setTimeout(()=>document.getElementById("cartela").scrollIntoView({behavior:"smooth"}),450)}}catch(e){}}
function links(c,l,box,after){const u=UI[l];const nav=document.createElement("div");nav.className="as-links";
 c.rooms.forEach(n=>{const b=document.createElement("button");b.type="button";b.textContent=u.room+" "+n;b.onclick=()=>{if(after)after();goRoom(n)};nav.appendChild(b)});
 if(c.site){const a=document.createElement("a");a.href=SITE+c.site;a.target="_blank";a.rel="noopener";a.textContent=u.site+" →";nav.appendChild(a)}
 box.appendChild(nav)}
/* sección */
const sec=document.createElement("section");sec.className="asi";sec.id="asi";sec.setAttribute("aria-labelledby","asi-h");
const fin=document.querySelector("section.fin");fin.parentNode.insertBefore(sec,fin);
function draw(){const l=L(),u=UI[l];sec.innerHTML='<div class="in"><span class="mono muted"></span><h2 id="asi-h"></h2><p class="lead muted"></p><div class="as-grid"></div></div>';
 sec.querySelector(".mono").textContent=u.e;sec.querySelector("h2").textContent=u.h;sec.querySelector(".lead").textContent=u.p;const g=sec.querySelector(".as-grid");
 C.filter(c=>c.kind!=="obj").forEach(c=>{const a=document.createElement("article");a.id="asi-"+c.id;const h=document.createElement("h3");h.textContent=c[l][0];const p=document.createElement("p");p.textContent=c[l][1];a.append(h,p);links(c,l,a);g.appendChild(a)})}
/* ficha emergente */
let pop=null;function closePop(){if(pop){pop.remove();pop=null}}
function openPop(c,btn){closePop();const l=L(),u=UI[l];pop=document.createElement("div");pop.className="as-pop";pop.setAttribute("role","dialog");pop.setAttribute("aria-label",c[l][0]);
 pop.innerHTML='<div class="as-top"><h4></h4><button type="button" class="as-x"></button></div><p></p>';pop.querySelector("h4").textContent=c[l][0];pop.querySelector("p").textContent=c[l][1];
 const x=pop.querySelector(".as-x");x.textContent="✕";x.setAttribute("aria-label",u.x);x.onclick=closePop;
 links(c,l,pop,closePop);const m=document.createElement("button");m.type="button";m.className="as-more";m.textContent=u.more+" ↓";m.onclick=()=>{closePop();document.getElementById("asi-"+c.id).scrollIntoView({behavior:"smooth",block:"center"})};pop.querySelector(".as-links").appendChild(m);
 document.body.appendChild(pop);x.focus({preventScroll:true})}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closePop()});
document.addEventListener("click",e=>{if(pop&&!pop.contains(e.target)&&!e.target.closest(".as-term"))closePop()});
/* palabras clave dentro de la cartela de cada pieza */
function linkify(){const l=L();const cart=document.getElementById("cartela");if(!cart)return;const used=new Set();
 const list=[];C.forEach(c=>c.terms[l].forEach(t=>list.push([t,c])));list.sort((a,b)=>b[0].length-a[0].length);
 const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");const re=new RegExp("(^|[^\\p{L}])("+list.map(x=>esc(x[0])).join("|")+")(?=[^\\p{L}]|$)","iu");
 cart.querySelectorAll(".txt p, .quote").forEach(p=>{const w=document.createTreeWalker(p,NodeFilter.SHOW_TEXT);const nodes=[];while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{let s=n.nodeValue,frag=null,m;while((m=re.exec(s))){const term=m[2];const c=list.find(x=>x[0].toLowerCase()===term.toLowerCase())[1];const start=m.index+m[1].length;
    if(used.has(c.id)){frag=frag||document.createDocumentFragment();frag.appendChild(document.createTextNode(s.slice(0,start+term.length)));s=s.slice(start+term.length);continue}
    used.add(c.id);frag=frag||document.createDocumentFragment();frag.appendChild(document.createTextNode(s.slice(0,start)));
    const b=document.createElement("button");b.type="button";b.className="as-term";b.textContent=term;b.onclick=ev=>{ev.stopPropagation();openPop(c,b)};frag.appendChild(b);s=s.slice(start+term.length)}
   if(frag){frag.appendChild(document.createTextNode(s));n.parentNode.replaceChild(frag,n)}})})}
const cart=document.getElementById("cartela");let busy=false;
new MutationObserver(()=>{if(busy)return;busy=true;linkify();busy=false}).observe(cart,{childList:true});
new MutationObserver(()=>{closePop();draw()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
draw();linkify();
})();
