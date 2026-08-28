/* Alternância de tema.
   A leitura inicial da preferência acontece no <head> do index.html,
   antes da primeira pintura, para não piscar branco em quem usa tema escuro.
   Aqui fica apenas o botão. */
(function () {
  "use strict";

  var root = document.documentElement;
  var btn  = document.getElementById('themeBtn');
  if (!btn) return;

  btn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('tema', next); } catch (e) {}
  });
})();
