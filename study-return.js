/* Unified return to the selected course level; no progress records are changed. */
(() => {
 'use strict';
 const valid=v=>['A1','A2','B1','B2'].includes(v);
 const page=location.pathname.split('/').pop()||'';
 const fixed=(/^a1(?:[-.]|plus)/.test(page)&&page!=='a1-a2-tematikus-olvasmanyok.html')||page==='pekseg.html'||page==='elo-magyar-a1-parbeszedek.html'?'A1':/^a2(?:[-.]|$)/.test(page)&&page!=='a2-b1-uj-helyzetek.html'?'A2':null;
 const shared=['elo-magyar-parbeszedek.html','a2-b1-uj-helyzetek.html'].includes(page);
 let selectedAdvent=null;
 const session=()=>{try{return sessionStorage.getItem('tanmuhely-nav-level')}catch(_){return null}};
 function level(){
  if(fixed)return fixed;
  if(selectedAdvent)return selectedAdvent;
  const sel=document.querySelector('select#level');
  if(valid(sel?.value))return sel.value;
  const active=document.querySelector('#levels [data-level].active, #levels [data-level][aria-pressed="true"]');
  if(valid(active?.dataset.level))return active.dataset.level;
  const param=new URLSearchParams(location.search).get('level');
  if(valid(param)&&(!shared||['A2','B1'].includes(param)))return param;
  if(param==='A2-B1')return session()==='B1'?'B1':'A2';
  const saved=session();
  if(shared)return ['A2','B1'].includes(saved)?saved:'A2';
  if(page==='advent.html')return param==='A1'?'A1':'A2';
  if(page==='magyar-szokasok.html')return saved==='A2'||saved==='B1'?saved:'A1';
  return valid(saved)?saved:'A1';
 }
 function refresh(){
  const l=level();
  for(const a of document.querySelectorAll('a[href]')){
   if(a.closest('noscript'))continue;
   const href=a.getAttribute('href');
   if(!/^(?:\.\/)?index\.html(?:\?level=(?:A1|A2|B1|B2))?$|^\.\/\?level=(?:A1|A2|B1|B2)$/.test(href))continue;
   if(/ежеднев|napi A1-kalandhoz/i.test(a.textContent))continue;
   const target='index.html?level='+l,label='← '+l+' · К меню / Vissza a menühöz';
   if(href!==target)a.setAttribute('href',target);
   if(a.textContent!==label)a.textContent=label;
   a.classList.add('study-return-link');
  }
  return l;
 }
 const style=document.createElement('style');style.textContent='.study-return-link{display:inline-flex;align-items:center;min-height:44px;line-height:1.35;font-weight:700;text-decoration:underline;text-underline-offset:.18em;padding:.2rem .15rem;max-width:100%;overflow-wrap:anywhere}.study-return-link:focus-visible{outline:2px solid currentColor;outline-offset:3px;border-radius:.2rem}';document.head.append(style);
 function init(){refresh();document.addEventListener('change',()=>refresh());document.addEventListener('click',e=>{
  if(page==='advent.html'){const b=e.target.closest('button#a1,button#a2');if(b)selectedAdvent=b.id.toUpperCase()}
  const l=refresh();if(e.target.closest('.study-return-link'))try{sessionStorage.setItem('tanmuhely-nav-level',l)}catch(_){}
 });window.addEventListener('pageshow',refresh)}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();