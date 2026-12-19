(function(){
  var S=window.SITE||{};
  document.querySelectorAll('[data-cfg]').forEach(function(el){var v=S[el.dataset.cfg];if(v)el.textContent=v;});
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');});});}
  var h=document.querySelector('header');
  if(h){var f=function(){h.classList.toggle('scrolled',window.scrollY>8);};f();window.addEventListener('scroll',f,{passive:true});}
  var els=document.querySelectorAll('.head,.card,.tw,.note,details');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -30px 0px'});
    els.forEach(function(el,i){el.classList.add('reveal');el.style.transitionDelay=((i%3)*70)+'ms';io.observe(el);});
  }
  var t=document.getElementById('themeBtn');
  if(t){t.addEventListener('click',function(){var r=document.documentElement,c=r.getAttribute('data-theme');
    if(!c){c=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}
    r.setAttribute('data-theme',c==='dark'?'light':'dark');});}
})();
