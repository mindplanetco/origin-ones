/* Origin Ones – interacciones de la web (sin dependencias) */
(function () {
  // Para recibir pedidos y mensajes por correo, escriba aquí un correo real. Vacío = modo demostración.
  var EMAIL = '';
  var D = window.OO_I18N, U = D.ui;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var sel = [], green = true;

  function pill(el, on) {
    el.style.background = on ? '#171717' : '#FFFFFF';
    el.style.color = on ? '#FFFFFF' : '#171717';
  }
  function refresh() {
    pill($('[data-act=green]'), green); pill($('[data-act=roast]'), !green);
    $$('[data-act=coffee]').forEach(function (c) {
      var k = +c.getAttribute('data-k'), on = sel.indexOf(k) > -1;
      c.style.borderColor = on ? '#C0342B' : '#F4F4F5';
      var spans = c.querySelectorAll('span'); spans[spans.length - 1].textContent = on ? U.inBox : U.addBox;
    });
    var n = $('[data-act=boxnote]');
    n.textContent = (sel.length ? U.noPrefix + sel.slice().sort().map(function (x) { return x + 1; }).join(', ') : U.noSel) + ' · ' + (green ? U.green : U.roast);
    var b = $('[data-act=box]'); if (!b.dataset.t) b.dataset.t = b.textContent; b.textContent = b.dataset.t;
  }
  function mail(subject, body) {
    window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }
  function demo(btn) { if (!btn.dataset.t) btn.dataset.t = btn.textContent; btn.textContent = U.demo; setTimeout(function () { btn.textContent = btn.dataset.t; }, 2500); }

  $('[data-act=green]').addEventListener('click', function () { green = true; refresh(); });
  $('[data-act=roast]').addEventListener('click', function () { green = false; refresh(); });
  $$('[data-act=coffee]').forEach(function (c) {
    c.addEventListener('click', function () {
      var k = +c.getAttribute('data-k'), i = sel.indexOf(k);
      if (i > -1) sel.splice(i, 1); else sel.push(k); refresh();
    });
  });
  $('[data-act=box]').addEventListener('click', function () {
    var n = $('[data-act=boxnote]').textContent;
    if (EMAIL) mail(U.boxSubject, n); else demo(this);
  });
  // Acordeón de compradores
  var accs = $$('[data-act=acc]');
  function setAcc(a) {
    accs.forEach(function (b, k) {
      b.style.borderColor = k === a ? '#C0342B' : '#171717';
      b.querySelector('.t').textContent = k === a ? D.items[k][1] : '';
    });
  }
  accs.forEach(function (b, k) { b.addEventListener('click', function () { setAcc(k); }); });
  // Formulario
  var sendBtn = $('[data-act=send]');
  if (sendBtn) sendBtn.addEventListener('click', function () {
    var f = $$('input,textarea').map(function (x) { return x.value; });
    if (EMAIL) mail(U.formSubject, f.join('\n')); else demo(this);
  });
  refresh();
})();
