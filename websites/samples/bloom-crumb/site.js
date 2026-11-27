(function(){if(location.search.indexOf('shot')>-1)document.documentElement.classList.add('shot');var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){n.classList.remove('open');b.setAttribute('aria-expanded','false')})})}
var els=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
els.forEach(function(el){io.observe(el)})}else{els.forEach(function(el){el.classList.add('in')})}
if('serviceWorker'in navigator&&document.querySelector('link[rel=manifest]')){navigator.serviceWorker.register('sw.js')}})();
