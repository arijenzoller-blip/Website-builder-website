(function(){
  var S=window.SITE||{};
  document.querySelectorAll('[data-cfg]').forEach(function(el){var v=S[el.dataset.cfg];if(v)el.textContent=v;});
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o);});
    n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');});});}
  var t=document.getElementById('themeBtn');
  if(t){t.addEventListener('click',function(){var r=document.documentElement,c=r.getAttribute('data-theme');
    if(!c){c=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'dark':'light';}
    r.setAttribute('data-theme',c==='dark'?'light':'dark');});}
})();
