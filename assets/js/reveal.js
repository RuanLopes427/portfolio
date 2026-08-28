/* Revela blocos .reveal conforme entram na viewport.
   Sem IntersectionObserver, tudo aparece de imediato. */
(function () {
  "use strict";

  var alvos = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function(entradas){
      entradas.forEach(function(e){
        if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    alvos.forEach(function(el){ obs.observe(el); });
  } else {
    alvos.forEach(function(el){ el.classList.add('in'); });
  }
})();
