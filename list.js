// "Everyone on this site": folded below the first generation; +/- opens a branch.
(function(){
const root=document.querySelector('ul.people');if(!root)return;
const kids=li=>[...li.children].find(c=>c.tagName==='UL');
function set(li,open){kids(li).hidden=!open;const b=li.querySelector(':scope>button');b.textContent=open?'\u2212':'+';b.setAttribute('aria-expanded',open);}
root.querySelectorAll('li').forEach(li=>{
 const b=document.createElement(kids(li)?'button':'span');b.className='toggle';li.prepend(b);
 if(!kids(li))return;
 b.type='button';b.setAttribute('aria-label',li.textContent.split(kids(li).textContent)[0].replace(/^[+\u2212]/,'').trim());
 b.addEventListener('click',()=>{
  const open=kids(li).hidden;set(li,open);
  if(open&&li.querySelectorAll('li').length<10)li.querySelectorAll('li').forEach(x=>{if(kids(x))set(x,true);});
 });
});
root.querySelectorAll('li').forEach(li=>{if(kids(li))set(li,li.parentElement===root);});
})();
