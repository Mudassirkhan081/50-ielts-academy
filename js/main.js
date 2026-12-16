(function(){
var d=document;d.documentElement.classList.add('js');
var $=function(s,c){return (c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
var hdr=$('.hdr');function onScroll(){if(hdr)hdr.classList.toggle('scrolled',window.scrollY>40)}window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var dr=$('.drawer');$$('.burger').forEach(function(b){b.addEventListener('click',function(){dr.classList.add('open')})});$$('.drawer .x, .drawer a').forEach(function(b){b.addEventListener('click',function(){dr.classList.remove('open')})});
// reveal
var rv=$$('.rv');if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});rv.forEach(function(el){var p=el.parentElement,k=0;if(p){var sib=Array.prototype.filter.call(p.children,function(c){return c.classList.contains('rv')});k=sib.indexOf(el)}el.style.transitionDelay=Math.min(k,5)*90+'ms';io.observe(el)})}else rv.forEach(function(el){el.classList.add('in')});
setTimeout(function(){rv.forEach(function(el){el.classList.add('in')})},5000);
// count up
var cu=$$('[data-count]');function run(el){var raw=el.dataset.count,end=parseFloat(raw),dec=(raw.split('.')[1]||'').length,pre=el.dataset.pre||'',suf=el.dataset.suf||'',t0=null;function step(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/1600,1),v=end*(1-Math.pow(1-p,3));el.textContent=pre+v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',')+suf;if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step)}
if('IntersectionObserver' in window){var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io2.unobserve(e.target)}})},{threshold:.4});cu.forEach(function(el){io2.observe(el)})}else cu.forEach(run);
// favourites
$$('.fav').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();b.classList.toggle('on');var i=$('i',b);if(i)i.className=b.classList.contains('on')?'fa-solid fa-heart':'fa-regular fa-heart'})});
// tabs filter
$$('[data-tabs]').forEach(function(t){var tgt=$(t.dataset.tabs);$$('button',t).forEach(function(b){b.addEventListener('click',function(){$$('button',t).forEach(function(x){x.classList.remove('on')});b.classList.add('on');var c=b.dataset.cat;$$('[data-cat]',tgt).forEach(function(el){var show=c==='*'||el.dataset.cat.split(' ').indexOf(c)>-1;el.style.display=show?'':'none'})})})});
// sort
$$('[data-sort]').forEach(function(s){var g=$(s.dataset.sort);s.addEventListener('change',function(){var cs=$$('[data-price]',g),v=s.value;cs.sort(function(a,b){if(v==='low')return a.dataset.price-b.dataset.price;if(v==='high')return b.dataset.price-a.dataset.price;return a.dataset.i-b.dataset.i});cs.forEach(function(c){g.appendChild(c)})})});
// testimonials
var ts=$$('.tslide'),td=$$('.tdots button'),ti=0,tt;function show(n){ti=(n+ts.length)%ts.length;ts.forEach(function(s,i){s.classList.toggle('on',i===ti)});td.forEach(function(b,i){b.classList.toggle('on',i===ti)})}
if(ts.length>1){td.forEach(function(b,i){b.addEventListener('click',function(){show(i);clearInterval(tt);tt=setInterval(function(){show(ti+1)},6500)})});tt=setInterval(function(){show(ti+1)},6500)}
// billing toggle
$$('.billing').forEach(function(bg){$$('button',bg).forEach(function(b){b.addEventListener('click',function(){$$('button',bg).forEach(function(x){x.classList.remove('on')});b.classList.add('on');var y=b.dataset.v==='y';$$('[data-m]').forEach(function(p){p.textContent=y?p.dataset.y:p.dataset.m});$$('[data-per]').forEach(function(p){p.textContent=y?p.dataset.yper:p.dataset.per})})})});
// toast
var toast=$('.toast');function say(m){if(!toast)return;$('span',toast).textContent=m;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(function(){toast.classList.remove('on')},2200)}
// cart
var cart=$('.cart'),scrim=$('.scrim'),items=[];function money(n){return (window.CUR||'$')+n.toFixed(2)}
function renderCart(){if(!cart)return;var box=$('.citems',cart),tot=0,n=0;box.innerHTML='';items.forEach(function(it,i){tot+=it.p*it.q;n+=it.q;var el=d.createElement('div');el.className='citem';el.innerHTML='<img alt="" src="'+it.img+'"><div><b></b><span></span></div><button aria-label="Remove"><i class="fa-solid fa-xmark"></i></button>';$('b',el).textContent=it.n;$('span',el).textContent=it.q+' × '+money(it.p);$('button',el).onclick=function(){items.splice(i,1);renderCart()};box.appendChild(el)});
 if(!items.length)box.innerHTML='<div class="cempty"><i class="fa-solid fa-bag-shopping" style="font-size:34px;opacity:.4"></i><p style="margin-top:12px">Your cart is empty</p></div>';
 $('.ctot',cart).textContent=money(tot);var free=+(cart.dataset.free||0);if(free){var left=free-tot;$('.shipmsg',cart).textContent=left>0?'Add '+money(left)+' more for free shipping':'You have unlocked free shipping';$('.shipbar i',cart).style.width=Math.min(100,tot/free*100)+'%'}
 $$('.ccount').forEach(function(c){c.textContent=n;c.classList.toggle('on',n>0)})}
function openCart(){if(cart){cart.classList.add('open');scrim.classList.add('on')}}function closeCart(){if(cart){cart.classList.remove('open');scrim.classList.remove('on')}}
$$('[data-open-cart]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openCart()})});if(scrim)scrim.onclick=closeCart;if(cart)$('header button',cart).onclick=closeCart;
$$('[data-add]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var q=1,qe=b.dataset.qty&&$(b.dataset.qty);if(qe)q=+qe.textContent;var f=items.filter(function(x){return x.n===b.dataset.add})[0];if(f)f.q+=q;else items.push({n:b.dataset.add,p:+b.dataset.p,img:b.dataset.img||'',q:q});renderCart();say('Added to cart: '+b.dataset.add);if(b.classList.contains('addc')){var ic=$('i',b),old=ic.className;b.classList.add('done');ic.className='fa-solid fa-check';setTimeout(function(){b.classList.remove('done');ic.className=old},1400)}})});
if(cart){renderCart();$('.checkout',cart).onclick=function(){say('Demo store: checkout is turned off')}}
// forms
$$('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var ok=$('.ok',f);if(ok)ok.classList.add('show');var b=$('button[type=submit]',f);if(b)b.innerHTML='<i class="fa-solid fa-check"></i> '+(f.dataset.demo||'Sent');if(!ok)say(f.dataset.demo||'Sent')})});
// lightbox
var lb=$('.lb');if(lb){var gi=$$('.gal .g img').map(function(i){return i.getAttribute('src')}),li=0,big=$('img',lb);function op(n){li=(n+gi.length)%gi.length;big.src=gi[li];lb.classList.add('open')}
 $$('.gal .g').forEach(function(g,i){g.addEventListener('click',function(){op(i)})});$('.x',lb).onclick=function(){lb.classList.remove('open')};$('.p',lb).onclick=function(){op(li-1)};$('.n',lb).onclick=function(){op(li+1)};d.addEventListener('keydown',function(e){if(!lb.classList.contains('open'))return;if(e.key==='Escape')lb.classList.remove('open');if(e.key==='ArrowLeft')op(li-1);if(e.key==='ArrowRight')op(li+1)})}
// product page
$$('.thumbs button').forEach(function(b){b.addEventListener('click',function(){$$('.thumbs button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');$('.pd .main img').src=$('img',b).getAttribute('src')})});
$$('.qty').forEach(function(q){var s=$('span',q);$$('button',q).forEach(function(b){b.addEventListener('click',function(){s.textContent=Math.max(1,+s.textContent+(+b.dataset.d))})})});
})();
