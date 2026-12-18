'use strict';
const menu=document.querySelector('.menu'), nav=document.querySelector('.nav-links');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
const equip=document.getElementById('equip');
document.querySelectorAll('[data-equipment]').forEach(b=>b.addEventListener('click',()=>{equip.value=b.dataset.equipment;document.querySelector('#orcamento').scrollIntoView();document.getElementById('modelo').focus({preventScroll:true});}));
document.getElementById('form').addEventListener('submit', e=>{e.preventDefault();const msg=['Olá, W Info! Gostaria de solicitar um orçamento.','Equipamento: '+equip.value,'Marca/modelo: '+(document.getElementById('modelo').value.trim()||'Não informado'),'Defeito: '+document.getElementById('defeito').value.trim()].join('\n');location.href='https://wa.me/5521995748562?text='+encodeURIComponent(msg);});
const photos=[
[3484,'celular','iPhone com vidro traseiro danificado'],[3485,'celular','iPhone em avaliação'],[3486,'celular','Tela de celular em atendimento'],[3487,'loja','Fachada da W Info'],[3488,'celular','Celular em processo de reparo'],[3489,'informatica','Interior de computador gamer'],[3490,'informatica','Notebook em atendimento'],[3491,'informatica','Notebook e SSD'],[3492,'informatica','Notebook em teste'],[3493,'celular','Celular em manutenção'],[3494,'informatica','Notebook e teclado para manutenção'],[3495,'celular','iPhone com vidro traseiro branco'],[3496,'celular','Celular em teste'],[3497,'celular','iPhone em atendimento'],[3498,'informatica','Notebook e bateria Dell'],[3499,'informatica','Notebook e teclado'],[3500,'celular','iPhone azul em atendimento'],[3501,'celular','iPhone roxo em atendimento'],[3502,'informatica','Notebook e SSD Kingston'],[3503,'informatica','Notebook e bateria']
];
let visible=photos, current=0, lastFocused=null;
const gallery=document.getElementById('gallery'), dialog=document.getElementById('lightbox'), large=document.getElementById('large-photo'), counter=document.getElementById('photo-count');
function src(n){return 'assets/fotos/'+n+'.webp';}
function showPhoto(idx){current=(idx+visible.length)%visible.length;const [n,,alt]=visible[current];large.src=src(n);large.alt=alt;counter.textContent=(current+1)+' / '+visible.length;}
function render(filter='all'){visible=photos.filter(p=>filter==='all'||p[1]===filter);gallery.replaceChildren();visible.forEach(([n,,alt], i)=>{const button=document.createElement('button');button.type='button';button.className='photo';button.setAttribute('aria-label','Ampliar: '+alt);const img=new Image();img.src=src(n);img.alt=alt;img.loading='lazy';img.decoding='async';img.width=780;img.height=1040;button.append(img);button.addEventListener('click',()=>{lastFocused=button;showPhoto(i);dialog.showModal();});gallery.append(button);});}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render(b.dataset.filter);}));
document.getElementById('close-photo').addEventListener('click',()=>dialog.close());
document.getElementById('prev-photo').addEventListener('click',()=>showPhoto(current-1));
document.getElementById('next-photo').addEventListener('click',()=>showPhoto(current+1));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showPhoto(current-1);if(e.key==='ArrowRight')showPhoto(current+1);});
dialog.addEventListener('close',()=>lastFocused?.focus());
render();
