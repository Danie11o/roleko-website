const categories = [
  {name:'Materiały konstrukcyjne i wiążące',icon:'building',items:['Cegły','Pustaki ceramiczne','Pustaki fundamentowe','Bloczki','Cement','Wapno','Systemy kominowe','Systemy wentylacyjne','Belki i pustaki stropowe','Ościeżnice']},
  {name:'Materiały izolacyjne i dociepleniowe',icon:'insulation',items:['Wełna mineralna','Styropian','Styrodur','Kleje do systemu dociepleń','Akcesoria do izolacji','Izolacja pionowa i pozioma','Tynki','Papy i lepiki']},
  {name:'Sucha zabudowa',icon:'boards',items:['Płyty gipsowo-kartonowe','Płyty OSB','Profile i akcesoria','Narożniki','Ościeżnice','Taśmy','Szpachle mineralne i gipsowe','Gładzie']},
  {name:'Kostka brukowa',icon:'paving',items:['Kostka brukowa','Krawężniki','Obrzeża','Gazony','Palisady','Płyty chodnikowe']},
  {name:'Chemia budowlana',icon:'paint',items:['Preparaty przygotowujące podłoże','Farby wewnętrzne','Emalie','Środki do drewna','Rozpuszczalniki i zmywacze','Preparaty uszczelniające','Farby i tynki zewnętrzne','Kleje i zaprawy klejowe','Fugi','Zaprawy','Papy i lepiki','Szpachle mineralne i gipsowe','Gładzie']},
  {name:'Narzędzia i akcesoria',icon:'tools',items:['Narzędzia ręczne','Narzędzia ogrodowe','Elektronarzędzia','Osprzęt do elektronarzędzi','Akcesoria malarskie','Akcesoria murarskie','Akcesoria pomiarowe i traserskie','Akcesoria ścierne i tnące','Technika mocowań','Okucia i zamknięcia','Inne akcesoria']},
  {name:'Artykuły ogrodnicze',icon:'garden',items:['Węże ogrodowe','Armatura do węży','Zraszacze i pistolety','Narzędzia ogrodowe','Plandeki i folie','Maty osłonowe']},
  {name:'Systemy kanalizacyjne',icon:'pipes',items:['Kanalizacja zewnętrzna','Kanalizacja wewnętrzna','Przydomowe oczyszczalnie']},
  {name:'Elektryka',icon:'electric',items:['Kable i przewody','Przedłużacze i rozgałęziacze','Gniazda','Włączniki i akcesoria','Puszki instalacyjne','Bezpieczniki','Wskaźniki napięcia','Taśmy izolacyjne','Żarówki','Naświetlacze LED']},
  {name:'Odzież robocza i BHP',icon:'safety',items:['Rękawice','Spodnie robocze','Obuwie','Kamizelki','Nakolanniki','Okulary i maski','Kaski','Ochronniki słuchu']}
];
const productPhotos = [
  [['Cegły','cegly.jpg'],['Pustaki ceramiczne','pustakiceramiczne.jpg'],['Pustaki fundamentowe','pustakifundamentowe.jpg'],['Bloczki','bloczki.jpg'],['Cement','cement.jpg'],['Wapno','wapno.jpg'],['Systemy kominowe','komin.jpg'],['Systemy wentylacyjne','wentylacja.jpg'],['Belki i pustaki stropowe','stropy.jpg'],['Ościeżnice','oscieznice.jpg']],
  [['Wełna mineralna','welnamineralna.jpg'],['Styropian','styropian.jpg'],['Styrodur','styrodur.jpg'],['Kleje do systemu dociepleń','kleje.jpg'],['Akcesoria do izolacji','akcesoria_izolacja.jpg'],['Izolacja pionowa i pozioma','papylepiki.jpg'],['Tynki','tynki.jpg'],['Papy i lepiki','papylepiki.jpg']],
  [['Płyty gipsowo-kartonowe','plyty_gk.jpg'],['Płyty OSB','plyty_osb.jpg'],['Profile i akcesoria','profile.jpg'],['Narożniki','naroznikilistwy.jpg'],['Ościeżnice','oscieznice.jpg'],['Taśmy','sz_tasmy.jpg'],['Szpachle mineralne i gipsowe','szpachle.jpg'],['Gładzie','gladzie.jpg']],
  [['Kostka brukowa','kostka_brukowa.jpg'],['Krawężniki','krawezniki.jpg'],['Obrzeża','obrzeza.jpg'],['Gazony','gazony.jpg'],['Palisady','palisady.jpg'],['Płyty chodnikowe','plyty_chodnikowe.jpg']],
  [['Preparaty przygotowujące podłoże','pr_przygot_podloze.jpg'],['Farby wewnętrzne','farby.jpg'],['Emalie','emalie.jpg'],['Środki do drewna','impregnaty.jpg'],['Rozpuszczalniki i zmywacze','rozpuszczalniki.jpg'],['Preparaty uszczelniające','preparaty_uszczelniajace.jpg'],['Farby i tynki zewnętrzne','farbytynki.jpg'],['Kleje i zaprawy klejowe','kleje_md.jpg'],['Fugi','fugi.jpg'],['Zaprawy','zaprawy.jpg'],['Papy i lepiki','papylepiki.jpg'],['Szpachle mineralne i gipsowe','szpachle.jpg'],['Gładzie','gladzie.jpg']],
  [['Narzędzia ręczne','narzedzia_reczne.jpg'],['Narzędzia ogrodowe','narzedzia_ogrodowe.jpg'],['Elektronarzędzia','elektronarzedzia.jpg'],['Osprzęt do elektronarzędzi','osprzetdoelektronarzedzi.jpg'],['Akcesoria malarskie','akcesoriamalarskie.jpg'],['Akcesoria murarskie','akcesoriamurarskie.jpg'],['Akcesoria pomiarowe i traserskie','akcesoriapomiarowe.jpg'],['Akcesoria ścierne i tnące','akcesoriasciernetnace.jpg'],['Technika mocowań','technikamocowan.jpg'],['Okucia i zamknięcia','okuciazamkniecia.jpg'],['Inne akcesoria','inneakcesoria.jpg']],
  [['Węże ogrodowe','weze.jpg'],['Armatura do węży','armaturadowezy.jpg'],['Zraszacze i pistolety','zraszacze_pistolety.jpg'],['Narzędzia ogrodowe','narzedzia_ogrodowe.jpg'],['Plandeki i folie','plandeka.jpg'],['Maty osłonowe','mata.jpg']],
  [['Kanalizacja zewnętrzna','kanalizacja_zewnetrzna.jpg'],['Kanalizacja wewnętrzna','kanalizacja_wewnetrzna.jpg'],['Przydomowe oczyszczalnie','oczyszczalnia.jpg']],
  [['Kable i przewody','kable.jpg'],['Przedłużacze i rozgałęziacze','przedluzacze.jpg'],['Gniazda','gniazdka.jpg'],['Włączniki i akcesoria','wlaczniki.jpg'],['Puszki instalacyjne','puszki.jpg'],['Bezpieczniki','bezpieczniki.jpg'],['Wskaźniki napięcia','wskaznik_napiecia.jpg'],['Taśmy izolacyjne','tasmy_izolacyjne.jpg'],['Żarówki','zarowki.jpg'],['Naświetlacze LED','naswietlaczLED.jpg']],
  [['Rękawice','rekawice.jpg'],['Spodnie robocze','spodnie.jpg'],['Obuwie','trzewiki.jpg'],['Kamizelki','kamizelki.jpg'],['Nakolanniki','nakolanniki.jpg'],['Okulary i maski','okulary_maski.jpg'],['Kaski','kaski.jpg'],['Ochronniki słuchu','nauszniki.jpg']]
];
const grid=document.querySelector('#category-grid');
const illustrations={
  building:'<path d="M37 68V31l27-19 27 19v37M48 68V44h32v24M32 68h64"/><path d="M44 34h10m20 0h10"/>',
  insulation:'<path d="M25 25h56v12H25zM31 43h56v12H31zM25 61h56v12H25z"/><path d="m35 25 6 12m12-12 6 12m12-12 6 12M41 43l6 12m12-12 6 12m12-12 6 12"/>',
  boards:'<path d="m37 18 42-7 11 55-42 7zM27 29l42-7M38 40l42-7"/><path d="M47 29v34m19-37 7 34"/>',
  paving:'<path d="M24 28h24v18H24zM52 28h24v18H52zM80 28h16v18H80zM24 51h24v18H24zM52 51h24v18H52zM80 51h16v18H80z"/>',
  paint:'<path d="M36 28h48l-4 43H40zM33 28l7-13h40l7 13M48 15V9h23v6"/><path d="M46 42h28"/>',
  tools:'<path d="m35 20 42 48M31 16l13 3 6 14-13 6-9-9zM76 62l8-8 12 12-8 8z"/><path d="m72 24 12-12 11 11-12 12M82 34 61 55"/>',
  garden:'<path d="M25 59c3-29 22-43 50-42-1 27-16 46-45 47M29 70c12-17 26-29 43-40"/><path d="M64 29c7-8 18-11 30-10-1 13-7 22-19 27"/>',
  pipes:'<path d="M30 18v34a15 15 0 0 0 15 15h15V45h17a15 15 0 0 0 15-15V18"/><path d="M23 18h14m-14-5v10m52-5h22m-8-5v10M53 67v12m-5 0h10"/>',
  electric:'<path d="M58 10 32 51h20l-7 30 27-43H51z"/>',
  safety:'<path d="M34 67V42a25 25 0 0 1 50 0v25M26 42h66M43 40v26m33-26v26M34 67h50"/><path d="M47 20h24"/>'
};
if(grid) grid.innerHTML=categories.map((category,index)=>`<a class="category-card" href="oferta.html#dzial-${index+1}" aria-label="Zobacz kategorię: ${category.name}"><div class="category-image tone-${index%5}"><svg class="category-illustration" viewBox="0 0 120 90" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${illustrations[category.icon]}</svg></div><div class="category-content"><span class="category-index">${String(index+1).padStart(2,'0')}</span><h3>${category.name}</h3><p>${category.items.length} grup produktów</p></div></a>`).join('');
const offerGrid=document.querySelector('#full-offer');
if(offerGrid) offerGrid.innerHTML=categories.map((category,index)=>`<section class="offer-category" id="dzial-${index+1}"><div class="offer-category-head"><span>${String(index+1).padStart(2,'0')}</span><h2>${category.name}</h2></div>${productPhotos[index].length?`<div class="product-grid">${productPhotos[index].map(([name,src])=>`<article class="product-card"><div class="product-photo"><img src="${src}" alt="${name}" loading="lazy"></div><h3>${name}</h3></article>`).join('')}${category.items.filter(item=>!productPhotos[index].some(([name])=>name===item)).map(name=>`<article class="product-card product-text"><div class="product-photo product-no-photo" aria-hidden="true"></div><h3>${name}</h3></article>`).join('')}</div>`:`<ul class="offer-item-list">${category.items.map(item=>`<li>${item}</li>`).join('')}</ul>`}</section>`).join('');
const jump=document.querySelector('#offer-jump');
if(jump) jump.innerHTML=categories.map((category,index)=>`<a href="#dzial-${index+1}">${category.name}<span>↓</span></a>`).join('');
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
if(toggle&&nav) toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')==='true';toggle.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
document.querySelectorAll('.main-nav a').forEach(link=>link.addEventListener('click',()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false')}));
document.querySelectorAll('#year').forEach(el=>el.textContent=new Date().getFullYear());
