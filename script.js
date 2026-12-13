(function(){
const book=document.getElementById('book');
const pages=Array.from(document.querySelectorAll('section.page'));
const progress=document.getElementById('progressBar');
const tocList=document.getElementById('tocList');
const STORAGE_KEY='contrafisica_last_read';
function createTOC(){
const sections=[
{id:'cover',title:'Início'},
{id:'toc',title:'Sumário'},
{id:'manifesto',title:'Manifesto'},
{id:'prologo',title:'Prólogo'},
{id:'cap1',title:'Introdução'},
{id:'inversao1',title:'Inversão I: Natureza do Movimento'},
{id:'inversao2',title:'Inversão II: Força e Movimento'},
{id:'inversao3',title:'Inversão III: Gravitação Universal'},
{id:'inversao4',title:'Inversão IV: Relatividade do Movimento'},
{id:'inversao5',title:'Inversão V: Natureza do Calor'},
{id:'inversao6',title:'Inversão VI: Entropia e Tempo'},
{id:'inversao7',title:'Inversão VII: Dualidade da Luz'},
{id:'inversao8',title:'Inversão VIII: Eletromagnetismo'},
{id:'inversao9',title:'Inversão IX: Teoria de Campos'},
{id:'inversao10',title:'Inversão X: Estrutura Atômica'},
{id:'inversao11',title:'Inversão XI: Quantização e Catástrofe UV'},
{id:'inversao12',title:'Inversão XII: Limites da Física Clássica'},
{id:'fim',title:'Créditos'}
];
sections.forEach(section=>{
const li=document.createElement('li');
const a=document.createElement('a');
a.href='#'+section.id;
a.textContent=section.title;
a.addEventListener('click',(e)=>{
e.preventDefault();
saveCurrentPage();
const el=document.getElementById(section.id);
if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
});
li.appendChild(a);
tocList.appendChild(li);
});
}
function saveCurrentPage(){
const vh=window.innerHeight/2;
const currentIndex=pages.findIndex(p=>{
const rect=p.getBoundingClientRect();
return rect.top<=vh&&rect.bottom>=vh;
});
if(currentIndex>=0){
const pageId=pages[currentIndex].id||`page-${currentIndex}`;
const pageTitle=getPageTitle(currentIndex);
const lastRead={index:currentIndex,id:pageId,title:pageTitle,timestamp:Date.now(),progress:(currentIndex/(pages.length-1))*100};
localStorage.setItem(STORAGE_KEY,JSON.stringify(lastRead));
}
}
function getPageTitle(index){
const sections=['Início','Sumário','Manifesto','Prólogo','Introdução','Inversão I','Inversão II','Inversão III','Inversão IV','Inversão V','Inversão VI','Inversão VII','Inversão VIII','Inversão IX','Inversão X','Inversão XI','Inversão XII','Créditos'];
return sections[index]||`Página ${index+1}`;
}
function loadLastReadPosition(){
const saved=localStorage.getItem(STORAGE_KEY);
if(!saved)return null;
try{return JSON.parse(saved);}catch(e){return null;}
}
function goToLastRead(){
const lastRead=loadLastReadPosition();
if(lastRead&&lastRead.index>0&&lastRead.index<pages.length){
setTimeout(()=>{pages[lastRead.index].scrollIntoView({behavior:'smooth',block:'start'});},300);
}
}
window.addEventListener('keydown',(e)=>{
if(e.key===' '||e.key==='ArrowDown'||e.key==='PageDown'){e.preventDefault();scrollRelative(1);saveCurrentPage();}
if(e.key==='ArrowUp'||e.key==='PageUp'){e.preventDefault();scrollRelative(-1);saveCurrentPage();}
if(e.key==='Home'){e.preventDefault();document.getElementById('cover').scrollIntoView({behavior:'smooth'});saveCurrentPage();}
if(e.key==='End'){e.preventDefault();document.getElementById('fim').scrollIntoView({behavior:'smooth'});saveCurrentPage();}
});
function scrollRelative(dir){
const vh=window.innerHeight/2;
const currentIndex=pages.findIndex(p=>{
const rect=p.getBoundingClientRect();
return rect.top<=vh&&rect.bottom>=vh;
});
let nextIndex=currentIndex+dir;
if(nextIndex<0)nextIndex=0;
if(nextIndex>=pages.length)nextIndex=pages.length-1;
pages[nextIndex].scrollIntoView({behavior:'smooth',block:'start'});
}
book.addEventListener('scroll',()=>{
const total=book.scrollHeight-book.clientHeight;
const scrolled=book.scrollTop;
const pct=(total>0)?(scrolled/total)*100:0;
progress.style.width=pct+'%';
if(Date.now()%1000<50)saveCurrentPage();
});
window.addEventListener('hashchange',()=>{
const id=location.hash.replace('#','');
const el=document.getElementById(id);
if(el){el.scrollIntoView({behavior:'smooth',block:'start'});saveCurrentPage();}
});
window.addEventListener('load',()=>{
document.querySelectorAll('.title, .author').forEach(el=>el.style.willChange='transform,opacity');
createTOC();
setTimeout(()=>{goToLastRead();},500);
});
const media=window.matchMedia('(prefers-reduced-motion: reduce)');
if(media.matches)document.querySelectorAll('*').forEach(n=>n.style.animation='none');
window.addEventListener('beforeunload',saveCurrentPage);
window.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')saveCurrentPage();});
})();
