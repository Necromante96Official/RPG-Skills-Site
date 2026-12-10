/* ============================================
   RPG SKILLS - Novidades (changelog.html)
   Dados de js/generated/changelog-data.js (gerado de release-notes/*.md).
   A versão mais recente vira o card de destaque; as outras ficam agrupadas por era (5.x, 4.x...).
   Busca, filtro por tipo, abrir/fechar tudo e índice lateral com a versão visível em realce.
   ============================================ */
(function (RPG) {
  'use strict';

  var GRANDES = ['major', 'new', 'release'];
  var ORDEM_CAT = ['novo', 'classes', 'necromancia', 'colonos', 'interface', 'qol', 'desempenho', 'compat', 'correcao', 'geral'];

  var dados = [];
  var filtro = 'all';
  var termos = [];
  var observador = null;

  function t(k, f) { return RPG.i18n.t(k, f); }
  function esc(s) { return RPG.ui.esc(s); }
  function pacote(e) { return (RPG.i18n.lang() === 'en' ? e.en : e.pt) || e.pt || {}; }
  function era(v) { return v.split('.')[0]; }

  /** Marca os termos da busca só no texto, nunca dentro das tags. */
  function realcar(html) {
    if (!termos.length) return html;
    var re = new RegExp('(' + termos.map(function (x) {
      return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }).join('|') + ')', 'gi');
    return html.split(/(<[^>]+>)/).map(function (parte) {
      return parte.charAt(0) === '<' ? parte : parte.replace(re, '<mark>$1</mark>');
    }).join('');
  }

  function contagem(pack) {
    var mapa = {};
    (pack.sections || []).forEach(function (s) {
      var c = mapa[s.cat] || (mapa[s.cat] = { cat: s.cat, icon: s.icon, n: 0 });
      c.n += (s.items || []).length;
    });
    return ORDEM_CAT.map(function (c) { return mapa[c]; }).filter(Boolean);
  }

  function chips(pack, grande) {
    return '<ul class="pn-chips' + (grande ? ' pn-chips--grande' : '') + '">' + contagem(pack).map(function (c) {
      var nome = t('changelog.cat.' + c.cat, c.cat);
      return '<li class="pn-chip" data-cat="' + c.cat + '" title="' + esc(nome) + '"><span aria-hidden="true">' + c.icon + '</span>' +
        (grande ? '<span class="pn-chip__nome">' + nome + '</span>' : '<span class="sr-only">' + nome + '</span>') +
        '<b>' + c.n + '</b></li>';
    }).join('') + '</ul>';
  }

  function item(i) {
    var html = '<li>' + (i.label ? '<span class="pn-rotulo">' + i.label + '</span>' : '') +
      (i.text ? '<span class="pn-texto">' + i.text + '</span>' : '');
    if (i.sub) html += '<ul class="pn-sub">' + i.sub.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>';
    if (i.after) html += '<p class="pn-depois">' + i.after + '</p>';
    return html + '</li>';
  }

  function corpo(pack) {
    var html = '<div class="pn-corpo">';
    (pack.sections || []).forEach(function (s) {
      html += '<section class="pn-secao" data-cat="' + s.cat + '">' +
        '<h3 class="pn-secao__cab"><span class="pn-secao__icone" aria-hidden="true">' + s.icon + '</span>' +
        '<span>' + (s.heading || t('changelog.cat.' + s.cat, '')) + '</span><small>' + (s.items || []).length + '</small></h3>' +
        '<ul class="pn-itens">' + (s.items || []).map(item).join('') + '</ul></section>';
    });
    if (pack.note) html += '<p class="pn-nota">' + pack.note + '</p>';
    return html + '</div>';
  }

  function resumo(pack) {
    return pack.short || pack.intro || (pack.sections && pack.sections[0] && pack.sections[0].heading) || '';
  }

  function versao(e, destaque) {
    var pack = pacote(e);
    var aberta = termos.length > 0;
    var html = '<details class="pn-versao' + (destaque ? ' pn-versao--destaque' : '') + '" id="v' + e.version +
      '" data-cl-type="' + e.tag + '"' + (aberta ? ' open' : '') + '><summary>';
    if (destaque) {
      html += '<div class="pn-destaque__topo"><span class="pn-selo-novo">' + t('changelog.maisRecente', 'Mais recente') + '</span>' +
        '<span class="versao__tag versao__tag--' + e.tagClass + '">' + RPG.i18n.t(e.tagKey, e.tag) + '</span></div>' +
        '<div class="pn-destaque__titulo"><span class="pn-num pn-num--grande">v' + e.version + '</span>' +
        '<span class="pn-destaque__qtd"><b>' + e.total + '</b> ' + t('changelog.mudancas', 'mudanças') + '</span></div>' +
        (pack.intro ? '<p class="pn-destaque__intro">' + realcar(pack.intro) + '</p>' : '') + chips(pack, true) +
        '<span class="pn-ver"><span class="pn-ver__abrir">' + t('changelog.verTudo', 'Ver todas as mudanças') + '</span>' +
        '<span class="pn-ver__fechar">' + t('changelog.ocultar', 'Ocultar mudanças') + '</span></span>';
    } else {
      html += '<span class="pn-num">v' + e.version + '</span>' +
        '<span class="versao__tag versao__tag--' + e.tagClass + '">' + RPG.i18n.t(e.tagKey, e.tag) + '</span>' +
        '<span class="pn-resumo">' + realcar(esc(resumo(pack)).replace(/&lt;\/?strong&gt;/g, '')) + '</span>' +
        chips(pack, false) + '<span class="pn-seta" aria-hidden="true"></span>';
    }
    return html + '</summary>' + realcar(corpo(pack)) + '</details>';
  }

  function textoBusca(e) {
    var p = pacote(e);
    var partes = [e.version, p.title, p.intro, p.note];
    (p.sections || []).forEach(function (s) {
      partes.push(s.heading);
      (s.items || []).forEach(function (i) { partes.push(i.label, i.text, i.after, (i.sub || []).join(' ')); });
    });
    return partes.join(' ').replace(/<[^>]+>/g, '').toLowerCase();
  }

  function passa(e) {
    var tipoOk = filtro === 'all' || filtro === e.tag || (filtro === 'major' && GRANDES.indexOf(e.tag) !== -1);
    if (!tipoOk) return false;
    if (!termos.length) return true;
    var txt = textoBusca(e);
    return termos.every(function (x) { return txt.indexOf(x) !== -1; });
  }

  function desenhar() {
    var visiveis = dados.filter(passa);
    var destaque = document.getElementById('pn-destaque');
    var lista = document.getElementById('pn-lista');
    var primeira = dados[0];
    var comDestaque = visiveis[0] === primeira && !termos.length;
    destaque.innerHTML = comDestaque ? versao(primeira, true) : '';
    destaque.hidden = !comDestaque;

    var resto = comDestaque ? visiveis.slice(1) : visiveis;
    var html = '';
    var eraAtual = null;
    resto.forEach(function (e) {
      if (era(e.version) !== eraAtual) {
        if (eraAtual !== null) html += '</div></div>';
        eraAtual = era(e.version);
        var qtd = resto.filter(function (x) { return era(x.version) === eraAtual; }).length;
        html += '<div class="pn-era"><h2 class="pn-era__cab"><span class="pn-era__num">' + eraAtual + '.x</span>' +
          '<span class="pn-era__txt">' + RPG.i18n.tf('changelog.era', 'Versões {era}.x', { era: eraAtual }) + '</span>' +
          '<small>' + qtd + ' ' + (qtd === 1 ? t('changelog.versao', 'versão') : t('changelog.versoes', 'versões')) + '</small></h2><div class="pn-era__lista">';
      }
      html += versao(e, false);
    });
    if (eraAtual !== null) html += '</div></div>';
    lista.innerHTML = html;

    document.getElementById('pn-vazio').hidden = visiveis.length > 0;
    var mudancas = visiveis.reduce(function (s, e) { return s + e.total; }, 0);
    document.getElementById('pn-resultado').textContent = (termos.length || filtro !== 'all')
      ? RPG.i18n.tf('changelog.resultado', '{v} versões · {m} mudanças', { v: visiveis.length, m: RPG.i18n.formatNumber(mudancas) })
      : '';
    indice(visiveis);
    vigiar();
  }

  function indice(visiveis) {
    var html = '';
    var eraAtual = null;
    visiveis.forEach(function (e) {
      if (era(e.version) !== eraAtual) {
        if (eraAtual !== null) html += '</div>';
        eraAtual = era(e.version);
        html += '<div class="pn-indice__era"><span class="pn-indice__cab">' + eraAtual + '.x</span>';
      }
      html += '<a href="#v' + e.version + '" data-v="' + e.version + '">' + e.version + '</a>';
    });
    if (eraAtual !== null) html += '</div>';
    document.getElementById('pn-indice').innerHTML = html;
  }

  /** Realça no índice a versão que está na tela. */
  function vigiar() {
    if (!('IntersectionObserver' in window)) return;
    if (observador) observador.disconnect();
    observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (en) {
        if (!en.isIntersecting) return;
        var v = en.target.id.slice(1);
        document.querySelectorAll('#pn-indice a').forEach(function (a) {
          a.classList.toggle('ativo', a.getAttribute('data-v') === v);
        });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    document.querySelectorAll('.pn-versao').forEach(function (el) { observador.observe(el); });
  }

  function abrirHash() {
    var alvo = location.hash && document.getElementById(location.hash.slice(1));
    if (alvo && alvo.tagName === 'DETAILS') {
      alvo.open = true;
      alvo.scrollIntoView({ block: 'start' });
    }
  }

  function init() {
    dados = window.RPG_CHANGELOG || [];
    if (!document.getElementById('pn-lista') || !dados.length) return;

    var total = dados.reduce(function (s, e) { return s + e.total; }, 0);
    RPG.i18n.onChange(function () {
      document.getElementById('pn-total-mudancas').textContent = RPG.i18n.formatNumber(total);
      desenhar();
    });

    var espera = null;
    document.getElementById('pn-busca').addEventListener('input', function (ev) {
      clearTimeout(espera);
      espera = setTimeout(function () {
        termos = ev.target.value.toLowerCase().split(/\s+/).filter(function (x) { return x.length > 1; });
        desenhar();
      }, 160);
    });
    RPG.ui.bindFilterGroup(document.querySelectorAll('[data-cl]'), 'data-cl', function (f) {
      filtro = f || 'all';
      desenhar();
    });
    document.querySelectorAll('[data-pn-abrir]').forEach(function (b) {
      b.addEventListener('click', function () {
        var abrir = b.getAttribute('data-pn-abrir') === '1';
        document.querySelectorAll('.pn-versao').forEach(function (d) { d.open = abrir; });
      });
    });
    document.getElementById('pn-indice').addEventListener('click', function (ev) {
      var a = ev.target.closest('a');
      var alvo = a && document.getElementById(a.getAttribute('href').slice(1));
      if (alvo) alvo.open = true;
    });
    window.addEventListener('hashchange', abrirHash);
    setTimeout(abrirHash, 0);
  }

  RPG.changelog = { init: init };
})(window.RPG = window.RPG || {});
