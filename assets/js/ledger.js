/* Fita de auditoria — amostra sintética de CT-e renderizada no hero.
   Nenhum dado real da empresa entra aqui. */
(function () {
  "use strict";

  var registros = [
    ['3526', 'FILIAL 04', 'CIF',  true ],
    ['2624', 'FILIAL 11', 'FOB',  false],
    ['3526', 'FILIAL 01', 'CIF',  false],
    ['5226', 'FILIAL 07', 'FOB',  false],
    ['2924', 'FILIAL 04', 'CIF',  true ],
    ['3526', 'FILIAL 15', 'CLI',  false],
    ['4126', 'FILIAL 02', 'FOB',  false],
    ['3126', 'FILIAL 09', 'CIF',  false]
  ];
  function chave(prefixo, i){
    var corpo = String((i * 7919 + 104729) % 100000000).padStart(8, '0');
    return prefixo + '••••••••' + corpo;
  }
  var track = document.getElementById('ledgerTrack');
  if (track) {
    var html = '';
    for (var passe = 0; passe < 2; passe++) {
      for (var i = 0; i < registros.length; i++) {
        var r = registros[i];
        html += '<div class="ledger-row">'
              +   '<span>CT-e ' + chave(r[0], i + 1) + '</span>'
              +   '<span>TOMADOR <b>' + r[1] + '</b></span>'
              +   '<span>FORNECEDOR <b>' + r[2] + '</b></span>'
              +   (r[3] ? '<span class="flag">cobrado indevidamente</span>' : '<span>—</span>')
              + '</div>';
      }
    }
    track.innerHTML = html;
  }
})();
