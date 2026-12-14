/* Cê Tá Bão Fest: caixas de cerveja desenhadas (pedido do Lucas, 14/12, base: foto CAIXAS.png).
   Usado no site (/) e na apresentação (/passos/).
   <div class="pilha" data-pilha="a z|v a v z">: uma linha por "|", de cima pra baixo; a = amarela, v = vermelha, z = azul.
   <div class="parede" data-parede="5x4">: parede de caixas (colunas x linhas), cores alternadas.
   As caixas caem no lugar quando aparecem na tela (sem animação se a pessoa pediu menos movimento). */
(function () {
  var CORES = {
    v: { c: '#d8222a', d: '#7e0f14', t: '#ffd23f' },
    a: { c: '#ffc61a', d: '#a87a00', t: '#b41212' },
    z: { c: '#1a5fd8', d: '#0a2f80', t: '#ffc61a' }
  };
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '' +
    '.caixa{display:block;width:100%;height:auto;overflow:visible}' +
    '.pilha{--n:4;display:grid;width:min(100%,var(--largura,380px));margin-inline:auto;pointer-events:none}' +
    '.pilha-linha{position:relative;display:flex;justify-content:center;gap:1.5%}' +
    '.pilha-linha:not(:last-child){margin-bottom:calc(-100% * 14 / 120 / var(--n))}' +
    '.pilha-linha .caixa{width:calc((100% - 1.5% * (var(--n) - 1)) / var(--n));flex:none;transform:rotate(var(--r,0deg))}' +
    '.parede{--col:5;display:grid;grid-template-columns:repeat(var(--col),minmax(0,1fr));gap:3px;pointer-events:none}' +
    '.parede .caixa{transform:rotate(var(--r,0deg))}' +
    '.parede .caixa{overflow:hidden}' +
    '@media (prefers-reduced-motion:no-preference){' +
      '.caixas-js .caixa.cai{opacity:0;transform:translateY(-70px) rotate(calc(var(--r,0deg) * 6))}' +
      '.caixas-js .caixa.cai.no-lugar{opacity:1;transform:rotate(var(--r,0deg));transition:transform .6s cubic-bezier(.3,1.5,.55,1) var(--a,0s),opacity .25s linear var(--a,0s)}' +
    '}';

  // uma caixa: garrafas aparecendo em cima, janela com as garrafas dentro, alça vazada e "CÊ TÁ BÃO" na frente
  var garrafasTopo = '', garrafasDentro = '', divisorias = '';
  for (var i = 0; i < 5; i++) {
    var x = 20 + i * 20;
    garrafasTopo += '<path d="M' + (x - 4) + ' 16 L' + (x - 4) + ' 10 Q' + (x - 4) + ' 7 ' + (x - 2.5) + ' 6 L' + (x - 2.5) + ' 3 L' + (x + 2.5) + ' 3 L' + (x + 2.5) + ' 6 Q' + (x + 4) + ' 7 ' + (x + 4) + ' 10 L' + (x + 4) + ' 16 Z" fill="#4b2a0d"/>' +
      '<rect x="' + (x - 3.2) + '" y="0.6" width="6.4" height="3" rx="1" fill="#e7b416"/>' +
      '<rect x="' + (x - 2.6) + '" y="7.5" width="1.4" height="8" rx=".7" fill="rgba(255,255,255,.28)"/>';
    garrafasDentro += '<rect x="' + (x - 7) + '" y="24" width="14" height="22" rx="2.5" fill="#5e3712"/>' +
      '<rect x="' + (x - 5) + '" y="25" width="2.4" height="19" rx="1.2" fill="rgba(255,255,255,.22)"/>';
    if (i) divisorias += '<rect x="' + (x - 10.8) + '" y="22" width="1.6" height="24" fill="var(--c)"/>';
  }
  var simbolo = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs><g id="cx-caixa">' +
    '<g class="garrafas">' + garrafasTopo + '</g>' +
    '<rect x="1" y="14" width="118" height="70" rx="5" fill="var(--c)"/>' +
    '<rect x="1" y="14" width="118" height="4.5" rx="2" fill="rgba(255,255,255,.3)"/>' +
    '<rect x="8" y="22" width="104" height="24" rx="3" fill="var(--d)"/>' +
    garrafasDentro + divisorias +
    '<rect x="8" y="22" width="104" height="24" rx="3" fill="none" stroke="rgba(0,0,0,.28)" stroke-width="1.2"/>' +
    '<rect x="8" y="50" width="104" height="28" rx="3" fill="rgba(0,0,0,.07)"/>' +
    '<rect x="44" y="53" width="32" height="7" rx="3.5" fill="var(--d)"/>' +
    '<text x="60" y="73.5" text-anchor="middle" font-family="Bungee, Arial Black, sans-serif" font-size="9.5" fill="var(--t)" letter-spacing=".3">CÊ TÁ BÃO</text>' +
    '<rect x="1" y="80" width="118" height="4" rx="2" fill="rgba(0,0,0,.22)"/>' +
    '</g></defs></svg>';

  var n_ = 0;
  function caixa(cor, extra, vb) {
    var k = CORES[cor] || CORES.v;
    var r = ((n_++ * 37) % 7 - 3) * 0.5; // inclinação pequena e fixa, cada caixa de um jeito
    return '<svg class="caixa cai" viewBox="' + (vb || '0 0 120 84') + '" aria-hidden="true" focusable="false" style="--c:' + k.c + ';--d:' + k.d + ';--t:' + k.t + ';--r:' + r + 'deg;' + (extra || '') + '"><use href="#cx-caixa"/></svg>';
  }

  function montar() {
    if (!document.getElementById('cx-estilo')) {
      var st = document.createElement('style'); st.id = 'cx-estilo'; st.textContent = css; document.head.appendChild(st);
      var d = document.createElement('div'); d.innerHTML = simbolo; document.body.insertBefore(d.firstChild, document.body.firstChild);
    }
    document.documentElement.classList.add('caixas-js');
    var todas = [];
    [].forEach.call(document.querySelectorAll('.pilha[data-pilha]'), function (p) {
      var linhas = p.getAttribute('data-pilha').split('|'), n = 0, html = '';
      linhas.forEach(function (l) { n = Math.max(n, l.trim().split(/\s+/).length); });
      p.style.setProperty('--n', n);
      linhas.forEach(function (l, li) {
        var cs = l.trim().split(/\s+/);
        // de baixo pra cima: a linha de baixo cai primeiro
        var base = (linhas.length - 1 - li) * cs.length;
        html += '<div class="pilha-linha" style="z-index:' + (linhas.length - li) + '">' + cs.map(function (c, ci) { return caixa(c, '--a:' + ((base + ci) * 0.07).toFixed(2) + 's'); }).join('') + '</div>';
      });
      p.innerHTML = html; p.setAttribute('aria-hidden', 'true'); todas.push(p);
    });
    [].forEach.call(document.querySelectorAll('.parede[data-parede]'), function (p) {
      var m = p.getAttribute('data-parede').split('x'), col = +m[0] || 5, lin = +m[1] || 4, seq = ['v', 'a', 'z', 'a', 'v', 'z', 'z', 'v', 'a'], html = '';
      p.style.setProperty('--col', col);
      for (var y = 0; y < lin; y++) for (var x = 0; x < col; x++) html += caixa(seq[(x * 2 + y * 4 + (x * y) % 3) % seq.length], '--a:' + (((lin - 1 - y) * col + x) * 0.035).toFixed(2) + 's', '0 14 120 70');
      p.innerHTML = html; p.setAttribute('aria-hidden', 'true'); todas.push(p);
    });
    var cair = function (el) { [].forEach.call(el.querySelectorAll('.caixa'), function (c) { c.classList.add('no-lugar'); }); };
    if (calmo || !('IntersectionObserver' in window)) { todas.forEach(cair); return; }
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { cair(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.2 });
    todas.forEach(function (el) { obs.observe(el); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar); else montar();
})();
