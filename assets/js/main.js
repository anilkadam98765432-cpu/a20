(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function all(s){return [].slice.call(document.querySelectorAll(s));}
var A={g:2,e:2,p:2,a:2};var L={full:['Full-grain leather','The whole outer layer with its natural marks. The strongest leather, and the one that ages best.',95,'#8B4A2B'],top:['Top-grain leather','Lightly sanded and finished for an even surface. Refined and durable.',80,'#A0613A'],corr:['Corrected-grain leather','Sanded and stamped with an artificial grain, then coated. Uniform but less breathable.',55,'#7A5A48'],split:['Split leather or suede','From the lower layers of the hide, often brushed into suede or given a coated surface.',40,'#B89070'],bond:['Bonded or coated material','Scraps bonded together or a heavy coating over fabric. Likely to peel with time.',15,'#6E6660']};
function gt(){var k;if(A.g===3)k='split';else if(A.e===0||A.a===0)k=(A.p===0?'bond':'split');else if(A.g===0||A.p===0)k='corr';else if(A.g===2&&A.p===2&&A.a===2)k='full';else k='top';
 var l=L[k];$('gt-n').textContent=l[0];$('gt-d').textContent=l[1];$('gt-q').style.width=l[2]+'%';$('gt-sw').style.background=l[3]+(k==='split'?' radial-gradient(rgba(255,255,255,.18) 1px,transparent 1.5px) 0 0/5px 5px':k==='full'?' radial-gradient(rgba(0,0,0,.18) 1px,transparent 2px) 0 0/9px 7px':'');
 $('gt-x').textContent=k==='full'?'Look for small scars and pore variations: they are signs of the real thing, not flaws.':k==='bond'?'Bags like this can still be useful, but expect the surface to wear and peel with regular use.':'A visit to a leather specialist can confirm the grade if you want to be sure.';}
['g','e','p','a'].forEach(function(q){all('#gt-'+q+' button').forEach(function(b){b.addEventListener('click',function(){A[q]=+b.dataset.v;all('#gt-'+q+' button').forEach(function(x){x.classList.toggle('on',x===b);});gt();});});});if($('gt-n'))gt();
var T='veg',C='#D9B28A';function mix(h,f){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,tr=92,tg=46,tb=20;return 'rgb('+Math.round(r+(tr-r)*f)+','+Math.round(g+(tg-g)*f)+','+Math.round(b+(tb-b)*f)+')';}
function pt(){var u=+$('pt-u').value,s=+$('pt-s').value;$('pt-uv').textContent=u;$('pt-sv').textContent=['Low','Moderate','High'][s];var rate=(T==='veg'?1:.25)*(.3+u/7*.7)*(.7+s*.25)*(C==='#2A1A14'?.3:C==='#7A4A2E'?.6:1);
 var yrs=[0,1,2,3];$('pt-tl').innerHTML=yrs.map(function(y){var f=Math.min(.75,rate*y*.28);return '<div><i style="background:'+mix(C,f)+'"></i>'+(y?'Year '+y:'New')+'</div>';}).join('');
 var m=rate>.0?Math.round(6/Math.max(rate,.05)):99;$('pt-n').textContent=rate>.7?'A rich patina within months':rate>.35?'A steady, graceful change':rate>.12?'Slow and subtle':'Very little change';
 $('pt-d').textContent=rate>.12?'Expect a visible deepening of colour and a soft sheen after about '+Math.min(m,36)+' months, most of all on handles and edges.':'This leather is finished to stay much as it is, which suits anyone who prefers a bag that always looks new.';
 $('pt-x').textContent=s===2?'Strong sun can darken leather unevenly: rotate the bag and avoid leaving it in hot cars or windows.':'Clean hands and occasional conditioning help patina build evenly.';}
if($('pt-u')){$('pt-u').addEventListener('input',pt);$('pt-s').addEventListener('input',pt);all('#pt-t button').forEach(function(b){b.addEventListener('click',function(){T=b.dataset.v;all('#pt-t button').forEach(function(x){x.classList.toggle('on',x===b);});pt();});});all('#pt-c button').forEach(function(b){b.addEventListener('click',function(){C=b.dataset.c;all('#pt-c button').forEach(function(x){x.classList.toggle('on',x===b);});pt();});});pt();}
})();
