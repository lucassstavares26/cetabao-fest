/* Cê Tá Bão Fest: caixas de cerveja desenhadas (pedido do Lucas, 14/12, base: foto CAIXAS.png).
   Usado no site (/) e na apresentação (/passos/).
   <div class="pilha" data-pilha="a z|v a v z">: uma linha por "|", de cima pra baixo; a = amarela, v = vermelha, z = azul.
   <div class="parede" data-parede="5x4">: parede de caixas (colunas x linhas), cores alternadas.
   As caixas caem no lugar quando aparecem na tela (sem animação se a pessoa pediu menos movimento). */
(function () {
  var CORES = {
    v: { c: '#e1251b', d: '#7d0c08', t: '#ffd23f' },
    a: { c: '#ffc20e', d: '#9a6a00', t: '#b41212' },
    z: { c: '#1f5fd1', d: '#0a2a72', t: '#ffc61a' }
  };
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var css = '' +
    '.caixa{display:block;width:100%;height:auto;overflow:visible}' +
    '.pilha{--n:4;position:relative;display:grid;width:min(100%,var(--largura,380px));margin-inline:auto;pointer-events:none}' +
    '.pilha::after{content:"";position:absolute;left:4%;right:4%;bottom:-6px;height:14px;border-radius:50%;background:radial-gradient(closest-side,rgba(0,0,0,.45),transparent);z-index:-1}' +
    '.pilha-linha{position:relative;display:flex;justify-content:center;gap:.8%}' +
    '.pilha-linha:not(:last-child){margin-bottom:calc(-100% * 14 / 120 / var(--n))}' +
    '.pilha-linha .caixa{width:calc((100% - .8% * (var(--n) - 1)) / var(--n));flex:none;transform:rotate(var(--r,0deg));filter:drop-shadow(0 3px 3px rgba(0,0,0,.28))}' +
    '.parede{--col:5;display:grid;grid-template-columns:repeat(var(--col),minmax(0,1fr));gap:3px;pointer-events:none}' +
    '.parede .caixa{transform:rotate(var(--r,0deg));overflow:hidden}' +
    '@media (prefers-reduced-motion:no-preference){' +
      '.caixas-js .caixa.cai{opacity:0;transform:translateY(-70px) rotate(calc(var(--r,0deg) * 6))}' +
      '.caixas-js .caixa.cai.no-lugar{opacity:1;transform:rotate(var(--r,0deg));transition:transform .6s cubic-bezier(.3,1.5,.55,1) var(--a,0s),opacity .25s linear var(--a,0s)}' +
    '}';

  // caixa de plástico vista de frente (viewBox 120x84): boca com as tampinhas, borda, janela com as garrafas
  // âmbar atrás da grade, painel de baixo com a alça vazada e "CÊ TÁ BÃO". Duas versões: com os gargalos
  // aparecendo (a de cima da pilha) e sem (as de baixo, que têm outra caixa em cima).
  var tampas = '', gargalos = '', dentro = '', grade = '';
  for (var i = 0; i < 6; i++) {
    var x = 15 + i * 18;
    tampas += '<ellipse cx="' + x + '" cy="12.6" rx="5" ry="1.9" fill="#d9a514"/><ellipse cx="' + x + '" cy="12.2" rx="3.6" ry="1.1" fill="#f6d35a"/>';
    gargalos += '<path d="M' + (x - 5.6) + ' 16 C' + (x - 5.6) + ' 11 ' + (x - 2.6) + ' 10 ' + (x - 2.6) + ' 6 L' + (x - 2.6) + ' 3 L' + (x + 2.6) + ' 3 L' + (x + 2.6) + ' 6 C' + (x + 2.6) + ' 10 ' + (x + 5.6) + ' 11 ' + (x + 5.6) + ' 16 Z" fill="url(#cx-ambar)"/>' +
      '<rect x="' + (x - 1.7) + '" y="6" width="1.1" height="8" rx=".55" fill="rgba(255,236,200,.45)"/>' +
      '<rect x="' + (x - 3.3) + '" y=".4" width="6.6" height="3.2" rx="1" fill="#d9a514"/><rect x="' + (x - 3.3) + '" y=".4" width="6.6" height="1.2" rx=".6" fill="#f6d35a"/>';
    dentro += '<rect x="' + (x - 6.8) + '" y="23" width="13.6" height="25" rx="3" fill="url(#cx-ambar)"/>' +
      '<rect x="' + (x - 4.3) + '" y="24.5" width="1.8" height="20" rx=".9" fill="rgba(255,236,200,.38)"/>';
    if (i) grade += '<rect x="' + (x - 10.6) + '" y="21" width="3.2" height="28" fill="var(--c)"/><rect x="' + (x - 10.6) + '" y="21" width="1" height="28" fill="rgba(255,255,255,.25)"/>';
  }
  var boca = '<polygon points="6,9 114,9 118,16 2,16" fill="var(--d)"/>';          // boca da caixa
  var corpo =
    '<rect x="2" y="15" width="116" height="67" rx="5" fill="var(--c)"/>' +               // corpo
    '<rect x="10" y="21" width="100" height="28" rx="3" fill="var(--d)"/>' +              // janela
    dentro + grade +
    '<rect x="10" y="33.5" width="100" height="3" fill="var(--c)"/><rect x="10" y="33.5" width="100" height="1" fill="rgba(255,255,255,.22)"/>' + // travessa da grade
    '<rect x="10" y="21" width="100" height="3" fill="rgba(0,0,0,.35)"/>' +                // sombra de dentro
    '<rect x="2" y="15" width="116" height="67" rx="5" fill="url(#cx-luz)"/>' +           // volume (luz em cima, sombra embaixo)
    '<rect x="1" y="14" width="118" height="5" rx="2" fill="var(--c)"/><rect x="1" y="14" width="118" height="1.6" rx=".8" fill="rgba(255,255,255,.45)"/>' + // borda de cima
    '<rect x="2" y="18" width="6" height="62" fill="rgba(255,255,255,.1)"/><rect x="112" y="18" width="6" height="62" fill="rgba(0,0,0,.12)"/>' + // quinas
    '<rect x="12" y="52" width="96" height="26" rx="3" fill="rgba(0,0,0,.08)"/><rect x="12" y="52" width="96" height="1" fill="rgba(255,255,255,.2)"/>' + // painel
    '<rect x="39" y="55" width="42" height="9" rx="4.5" fill="var(--d)"/><rect x="39" y="55" width="42" height="9" rx="4.5" fill="rgba(0,0,0,.3)"/><rect x="42" y="64" width="36" height="1" rx=".5" fill="rgba(255,255,255,.3)"/>' + // alça
    '<text x="60" y="75.2" text-anchor="middle" font-family="Bungee, Arial Black, sans-serif" font-size="9" letter-spacing=".3" fill="rgba(0,0,0,.25)">CÊ TÁ BÃO</text>' +
    '<text x="60" y="74.6" text-anchor="middle" font-family="Bungee, Arial Black, sans-serif" font-size="9" letter-spacing=".3" fill="var(--t)">CÊ TÁ BÃO</text>' +
    '<rect x="3" y="80" width="114" height="4" rx="2" fill="rgba(0,0,0,.28)"/>';            // pé
  var simbolo = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="cx-luz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>' +
    '<linearGradient id="cx-ambar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a1203"/><stop offset=".3" stop-color="#7a3f0c"/><stop offset=".55" stop-color="#b9661c"/><stop offset=".8" stop-color="#5c2f08"/><stop offset="1" stop-color="#241002"/></linearGradient>' +
    '<g id="cx-caixa">' + boca + tampas + corpo + '</g>' +
    '<g id="cx-caixa-cheia">' + boca + gargalos + corpo + '</g>' +
    '</defs></svg>';

  var n_ = 0;
  function caixa(cor, extra, vb, cheia) {
    var k = CORES[cor] || CORES.v;
    var r = ((n_++ * 37) % 7 - 3) * 0.4; // inclinação pequena e fixa, cada caixa de um jeito
    return '<svg class="caixa cai" viewBox="' + (vb || '0 0 120 84') + '" aria-hidden="true" focusable="false" style="--c:' + k.c + ';--d:' + k.d + ';--t:' + k.t + ';--r:' + r + 'deg;' + (extra || '') + '"><use href="#' + (cheia ? 'cx-caixa-cheia' : 'cx-caixa') + '"/></svg>';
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
        html += '<div class="pilha-linha" style="z-index:' + (linhas.length - li) + '">' + cs.map(function (c, ci) { return caixa(c, '--a:' + ((base + ci) * 0.07).toFixed(2) + 's', null, li === 0); }).join('') + '</div>';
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
