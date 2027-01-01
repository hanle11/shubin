(function(){
var as=[].slice.call(document.querySelectorAll('figure.lead a, .gallery a')).filter(function(a){return /\.jpe?g$/i.test(a.getAttribute('href'))});
if(!as.length)return;
var rtl=(document.documentElement.getAttribute('dir')||'')==='rtl';
var lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');
lb.innerHTML='<button class="close" type="button" aria-label="Close">\u00d7</button><button class="prev" type="button" aria-label="Previous">\u2039</button><p></p><div class="n" dir="ltr"></div><button class="next" type="button" aria-label="Next">\u203a</button>';
document.body.appendChild(lb);
var img=document.createElement('img'),cap=lb.querySelector('p'),num=lb.querySelector('.n'),i=0;
function show(k){i=(k+as.length)%as.length;var a=as[i],f=a.closest('figure'),c=f&&f.querySelector('figcaption');img.src=a.getAttribute('href');img.alt=c?c.textContent:'';cap.innerHTML=c?c.innerHTML:'';num.textContent=(i+1)+' / '+as.length;}
function open(k){if(!img.parentNode)lb.insertBefore(img,cap);show(k);lb.classList.add('on');document.body.style.overflow='hidden';}
function close(){lb.classList.remove('on');document.body.style.overflow='';}
as.forEach(function(a,k){a.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(k);});});
lb.querySelector('.close').onclick=close;
lb.querySelector('.prev').onclick=function(e){e.stopPropagation();show(i+(rtl?1:-1));};
lb.querySelector('.next').onclick=function(e){e.stopPropagation();show(i+(rtl?-1:1));};
lb.addEventListener('click',function(e){if(e.target===lb)close();});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(i+(rtl?1:-1));else if(e.key==='ArrowRight')show(i+(rtl?-1:1));});
var x0=null;lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;},{passive:true});
lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(i+((d<0)!==rtl?1:-1));x0=null;});
})();
