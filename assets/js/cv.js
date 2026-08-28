/* Download do currículo.
   O arquivo vive em assets/docs/ — os botões [data-cv] apenas o disparam,
   o que mantém o mesmo estilo para o botão da barra e o do rodapé. */
(function () {
  "use strict";

  var CV_URL  = 'assets/docs/Ruan_Lopes_Analista_de_Dados.docx';
  var CV_NOME = 'Ruan_Lopes_Analista_de_Dados.docx';

  function baixarCV() {
    var a = document.createElement('a');
    a.href = CV_URL;
    a.download = CV_NOME;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-cv]'), function (btn) {
    btn.addEventListener('click', baixarCV);
  });
})();
