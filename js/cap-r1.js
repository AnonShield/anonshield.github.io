// Result 1. One clock at two zooms. The top panel runs the estimated AnonLFI v2.0 job on D2 (JSON, 550.54 MB, 70,951
// records) on a linear axis of about 92.9 hours. AnonShield standalone finishes at 453.1 s, which is a tick at the very
// start of that bar. A lens opens over the tick and magnifies the first 1,000 s in the bottom panel, where the three
// runs of Table 6 (AnonLFI v2.0, AnonShield presidio, AnonShield standalone) race on one clock and the AnonLFI v2.0 bar
// runs off the end. Both axes are linear and every bar is drawn to scale at every moment. Numbers are the paper's
// (Table 6, D2 JSON, and Section 4.1). The values that tick while the bars grow are only the stopwatch.
import { ligar } from './cap-base.js';

const DIC = {
  en: {
    nomes: ['AnonLFI v2.0 (est.)', 'AnonShield presidio', 'AnonShield standalone'],
    tA: 'Same clock, full scale', tB: 'The first 1,000 s, magnified',
    marcador: 'AnonShield standalone, 453.1 s',
    badge: 'faster than AnonLFI v2.0 (est.)',
    replay: 'Play again',
    legenda: 'Both panels are drawn to scale. The top panel runs the whole estimated job of AnonLFI v2.0, where AnonShield standalone is a tick at 453.1 s, and the bottom panel magnifies the first 1,000 s. D2, JSON, 550.54 MB, 70,951 records. AnonShield times are means, and the AnonLFI v2.0 time is the paper\u2019s estimate.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimated in the paper.' : '.'}</i>`,
    alt: 'Two panels on one clock for the D2 job, 70,951 records of JSON. The top panel shows the estimated AnonLFI v2.0 run growing to about 92.9 hours, 334,472 seconds, with AnonShield standalone as a tick at 453.1 seconds at the very start. A lens magnifies the first 1,000 seconds. There AnonShield standalone finishes at 453.1 seconds, at 1,250 KB/s, AnonShield presidio at 985.7 seconds, at 575 KB/s, and the AnonLFI v2.0 bar runs off the end, at 1.69 KB/s. The speedup of standalone is at least 738 times.',
  },
  pt: {
    nomes: ['AnonLFI v2.0 (est.)', 'AnonShield presidio', 'AnonShield standalone'],
    tA: 'Mesmo relógio, escala completa', tB: 'Os primeiros 1.000 s, ampliados',
    marcador: 'AnonShield standalone, 453,1 s',
    badge: 'mais rápido que o AnonLFI v2.0 (est.)',
    replay: 'Ver de novo',
    legenda: 'Os dois painéis estão em escala. O de cima percorre toda a execução estimada do AnonLFI v2.0, em que o AnonShield standalone é um traço em 453,1 s, e o de baixo amplia os primeiros 1.000 s. D2, JSON, 550,54 MB, 70.951 registros. Os tempos do AnonShield são médias, e o tempo do AnonLFI v2.0 é a estimativa do artigo.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimado no artigo.' : '.'}</i>`,
    alt: 'Dois painéis no mesmo relógio para o D2, 70.951 registros em JSON. O painel de cima mostra a execução estimada do AnonLFI v2.0 crescendo até cerca de 92,9 horas, 334.472 segundos, com o AnonShield standalone como um traço em 453,1 segundos, no início. Uma lupa amplia os primeiros 1.000 segundos. Ali o AnonShield standalone termina em 453,1 segundos, a 1.250 KB/s, o AnonShield presidio em 985,7 segundos, a 575 KB/s, e a barra do AnonLFI v2.0 passa do fim, a 1,69 KB/s. A aceleração do standalone é de pelo menos 738 vezes.',
  },
  es: {
    nomes: ['AnonLFI v2.0 (est.)', 'AnonShield presidio', 'AnonShield standalone'],
    tA: 'Mismo reloj, escala completa', tB: 'Los primeros 1.000 s, ampliados',
    marcador: 'AnonShield standalone, 453,1 s',
    badge: 'más rápido que AnonLFI v2.0 (est.)',
    replay: 'Ver otra vez',
    legenda: 'Los dos paneles están a escala. El de arriba recorre toda la ejecución estimada de AnonLFI v2.0, en la que AnonShield standalone es una marca en 453,1 s, y el de abajo amplía los primeros 1.000 s. D2, JSON, 550,54 MB, 70.951 registros. Los tiempos de AnonShield son promedios, y el tiempo de AnonLFI v2.0 es la estimación del artículo.',
    dica: (n) => `<b>${n.nome}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimado en el artículo.' : '.'}</i>`,
    alt: 'Dos paneles con el mismo reloj para D2, 70.951 registros en JSON. El panel de arriba muestra la ejecución estimada de AnonLFI v2.0 creciendo hasta unas 92,9 horas, 334.472 segundos, con AnonShield standalone como una marca en 453,1 segundos, al inicio. Una lupa amplía los primeros 1.000 segundos. Allí AnonShield standalone termina en 453,1 segundos, a 1.250 KB/s, AnonShield presidio en 985,7 segundos, a 575 KB/s, y la barra de AnonLFI v2.0 se sale del final, a 1,69 KB/s. La aceleración de standalone es de al menos 738 veces.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const COR = { claro: '129, 140, 248', indigo: '99, 102, 241', gris: '166, 170, 198', verde: '34, 197, 94' };
const FULL_S = 1000;               // seconds shown in the magnified panel

function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return {
      W: 800, H: 396, AX0: 186, AX1: 628, largo: true,
      tA: { x: 0, y: 14 }, nomeA: { x: 0, y: 74 }, lidoA: { x: 800, y: 67 }, sA: { x: 800, y: 85 }, banda: { y: 52, h: 32 },
      marcador: { x: 200, y: 40, anc: 'start' }, regA: { linha: 90, rotulo: 112, ticks: [30, 60] }, haste: false, cunha: { y0: 90, y1: 208 },
      tB: { x: 0, y: 196 }, lanes: [218, 264, 310], lh: 30, regB: 356,
      badge: { x: 800, y: 144, cap: 168 }, fb: 46,
    };
  }
  return {
    W: 440, H: 452, AX0: 10, AX1: 430, largo: false,
    tA: { x: 10, y: 14 }, nomeA: { x: 10, y: 40 }, lidoA: { x: 430, y: 40 }, sA: null, banda: { y: 48, h: 26 },
    marcador: { x: 22, y: 100, anc: 'start' }, regA: { linha: 80, rotulo: 100, ticks: [] }, haste: true, cunha: { y0: 110, y1: 172 },
    tB: { x: 10, y: 194 }, lanes: [226, 294, 362], lh: 26, regB: 420,
    badge: { x: 430, y: 154, cap: 122 }, fb: 38,
  };
}

export function iniciar(figura, site) {
  const D = site.fatos.d2.json;
  const LANES = [
    { k: 'v2', s: D.v2.s, kbs: D.v2.kbs, est: true },
    { k: 'pr', s: D.presidio.s, kbs: D.presidio.kbs },
    { k: 'st', s: D.standalone.s, kbs: D.standalone.kbs },
  ];
  const S = { a: 0, b: 0 };
  let G = null;

  function pintar(r) {
    r.barraA.setAttribute('width', (S.a * r.wA).toFixed(2));
    const horas = S.a * r.horasTotal;
    r.lidoA.textContent = S.a >= 1 ? `\u223c${site.fmt(r.horasTotal, 1)} h` : `${site.fmt(horas, 1)} h`;
    const s = S.b * FULL_S;
    r.cabeca.setAttribute('transform', `translate(${(S.b * r.wA).toFixed(2)} 0)`);
    r.lanes.forEach((l) => {
      const L = l.L;
      const atual = L.est ? s : Math.min(s, L.s);
      l.barra.setAttribute('width', ((atual / FULL_S) * r.wA).toFixed(2));
      if (L.est) l.tempo.textContent = S.b >= 1 ? `\u223c${site.fmt(L.s)} s` : `${site.fmt(atual, 1)} s`;
      else l.tempo.textContent = `${site.fmt(atual, 1)} s`;
    });
  }

  const cfg = {
    nome: 'r1', css: ['cap-r1'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      const wA = G.AX1 - G.AX0;
      vista.innerHTML = `
        <div class="r1-quadro">
          <svg class="r1-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>`;
      const svg = vista.querySelector('.r1-svg');
      const defs = el('defs', {}, svg);
      const hatch = el('pattern', { id: 'r1-hach', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('rect', { width: 8, height: 8, fill: `rgba(${COR.gris}, 0.16)` }, hatch);
      el('rect', { width: 4, height: 8, fill: `rgba(${COR.gris}, 0.5)` }, hatch);
      const gc = el('linearGradient', { id: 'r1-cunha', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      el('stop', { offset: 0, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0.3 }, gc);
      el('stop', { offset: 1, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0.04 }, gc);
      const gp = el('linearGradient', { id: 'r1-prata', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
      el('stop', { offset: 0, 'stop-color': '#6366f1' }, gp);
      el('stop', { offset: 1, 'stop-color': '#a5b4fc' }, gp);
      const clipC = el('clipPath', { id: 'r1-clip-cunha' }, defs);
      const clipR = el('rect', { x: 0, y: G.cunha.y0 - 2, width: G.W, height: 0 }, clipC);

      // titles
      const tA = el('text', { x: G.tA.x, y: G.tA.y, class: 'r1-tit' }, svg); tA.textContent = t.tA;
      const tB = el('text', { x: G.tB.x, y: G.tB.y, class: 'r1-tit' }, svg);
      const partesB = G.largo ? t.tB.split(/,\s+(?=[^\d\s])/) : [t.tB];  // two short lines, so it stays left of the lens
      partesB.forEach((p, i) => { const ln = el('tspan', { x: G.tB.x, dy: i ? 15 : 0 }, tB); ln.textContent = p + (i < partesB.length - 1 ? ',' : ''); });

      // top panel: the AnonLFI v2.0 job on a linear axis of 334,472 s
      const gA = el('g', { class: 'r1-a' }, svg);
      const yb = G.banda.y, hb = G.banda.h;
      const nomeA = el('text', { x: G.nomeA.x, y: G.nomeA.y, class: 'r1-nome' }, gA); nomeA.textContent = t.nomes[0];
      el('rect', { x: G.AX0, y: yb, width: wA, height: hb, rx: 4, fill: `rgba(${COR.gris}, 0.07)` }, gA);
      const barraA = el('rect', { class: 'r1-barra-a', x: G.AX0, y: yb, width: 0, height: hb, rx: 4, fill: 'url(#r1-hach)', stroke: `rgba(${COR.gris}, 0.55)`, 'stroke-width': 1 }, gA);
      const lidoA = el('text', { x: G.lidoA.x, y: G.lidoA.y, 'text-anchor': 'end', class: 'r1-tempo' }, gA);
      if (G.sA) { const sA = el('text', { x: G.sA.x, y: G.sA.y, 'text-anchor': 'end', class: 'r1-kbs' }, gA); sA.textContent = `\u223c${site.fmt(D.v2.s)} s`; }
      // ruler of the top panel, in hours
      const horasTotal = D.v2.s / 3600;
      const regA = el('g', { class: 'r1-regua' }, svg);
      el('path', { d: `M${G.AX0} ${G.regA.linha} H${G.AX1}`, stroke: `rgba(${COR.gris}, 0.4)`, 'stroke-width': 1 }, regA);
      for (const h of G.regA.ticks) {
        const x = G.AX0 + (h / horasTotal) * wA;
        el('path', { d: `M${x} ${G.regA.linha} v5`, stroke: `rgba(${COR.gris}, 0.55)` }, regA);
        const tx = el('text', { x, y: G.regA.rotulo, 'text-anchor': 'middle', class: 'r1-marca' }, regA); tx.textContent = `${h} h`;
      }
      el('path', { d: `M${G.AX1} ${G.regA.linha} v5`, stroke: `rgba(${COR.gris}, 0.55)` }, regA);
      // the AnonShield tick at 453.1 s
      const xTick = G.AX0 + (D.standalone.s / D.v2.s) * wA;
      const tick = el('g', { class: 'r1-tick' }, svg);
      const tickIn = el('g', { class: 'r1-tick-in' }, tick);
      el('rect', { x: xTick - 1.6, y: yb - 6, width: 3.2, height: hb + 12, rx: 1.6, fill: '#a5b4fc' }, tickIn);
      el('circle', { class: 'r1-tick-halo', cx: xTick, cy: yb + hb / 2, r: 12, fill: 'none', stroke: '#a5b4fc', 'stroke-width': 1.6 }, tickIn);
      const tickT = el('text', { x: G.marcador.x, y: G.marcador.y, 'text-anchor': G.marcador.anc, class: 'r1-marcador' }, tick);
      tickT.textContent = t.marcador;
      if (G.haste) el('path', { d: `M${xTick} ${yb + hb + 8} V${G.cunha.y0}`, stroke: `rgba(${COR.claro}, 0.8)`, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, tick);

      // the lens: a wedge from the tick down to the whole width of the bottom panel
      const gW = el('g', { class: 'r1-cunha', 'clip-path': 'url(#r1-clip-cunha)' }, svg);
      const x1 = xTick + 1.6;
      el('polygon', { points: `${G.AX0 - 1.6},${G.cunha.y0} ${x1},${G.cunha.y0} ${G.AX1},${G.cunha.y1} ${G.AX0},${G.cunha.y1}`, fill: 'url(#r1-cunha)' }, gW);
      el('path', { d: `M${G.AX0 - 1.6} ${G.cunha.y0} L${G.AX0} ${G.cunha.y1}`, stroke: `rgba(${COR.claro}, 0.8)`, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, gW);
      el('path', { d: `M${x1} ${G.cunha.y0} L${G.AX1} ${G.cunha.y1}`, stroke: `rgba(${COR.claro}, 0.8)`, 'stroke-width': 1.2, 'stroke-dasharray': '4 4' }, gW);

      // bottom panel: the three runs on 0 to 1,000 s
      const gB = el('g', { class: 'r1-b' }, svg);
      const lanes = LANES.map((L, k) => {
        const y = G.lanes[k], h = G.lh;
        const grupo = el('g', { class: 'r1-lane r1-lane-' + L.k }, gB);
        const nome = el('text', { x: G.largo ? 0 : G.AX0, y: G.largo ? y + h / 2 + 5 : y - 8, class: 'r1-nome' + (k === 2 ? ' r1-nome-st' : '') }, grupo); nome.textContent = t.nomes[k];
        el('rect', { x: G.AX0, y, width: wA, height: h, rx: 4, fill: `rgba(${COR.gris}, 0.07)` }, grupo);
        const fill = k === 0 ? 'url(#r1-hach)' : k === 1 ? `rgba(${COR.indigo}, 0.62)` : 'url(#r1-prata)';
        const barra = el('rect', { class: 'r1-barra', x: G.AX0, y, width: 0, height: h, rx: 4, fill, stroke: k === 0 ? `rgba(${COR.gris}, 0.55)` : 'none', 'stroke-width': 1 }, grupo);
        const seta = el('path', { class: 'r1-seta', d: `M${G.AX1 - 20} ${y + h / 2 - 7} l8 7 l-8 7`, fill: 'none', stroke: 'rgba(232, 234, 240, 0.9)', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, grupo);
        const xFim = G.AX0 + (L.s / FULL_S) * wA - 14;
        const ok = el('g', { class: 'r1-ok', transform: `translate(${xFim.toFixed(2)} ${y + h / 2})`, opacity: 0 }, grupo);
        const okIn = el('g', { class: 'r1-ok-in' }, ok);
        el('circle', { r: h * 0.3, fill: `rgb(${COR.verde})` }, okIn);
        el('path', { d: 'M-3.6 0.4 L-1.1 2.9 L3.8 -2.5', fill: 'none', stroke: '#06210f', 'stroke-width': 1.9, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, okIn);
        const tempo = el('text', { x: G.largo ? G.W : G.AX1, y: G.largo ? y + 14 : y - 8, 'text-anchor': 'end', class: 'r1-tempo' + (k === 2 ? ' r1-tempo-st' : '') }, grupo);
        const kbs = el('text', { x: G.largo ? G.W : G.AX1, y: G.largo ? y + 31 : y + h + 15, 'text-anchor': 'end', class: 'r1-kbs', opacity: 0 }, grupo);
        kbs.textContent = `${site.fmt(L.kbs, L.kbs < 10 ? 2 : 0)} KB/s`;
        const hit = el('rect', { x: 0, y: y - (G.largo ? 4 : 22), width: G.W, height: h + (G.largo ? 8 : 40), fill: 'transparent', 'data-k': k }, grupo);
        return { L, y, h, barra, seta, ok, okIn, tempo, kbs, hit, grupo };
      });
      // ruler of the bottom panel
      const regB = el('g', { class: 'r1-regua' }, svg);
      const yr = G.regB - 4;
      el('path', { d: `M${G.AX0} ${yr} H${G.AX1}`, stroke: `rgba(${COR.gris}, 0.4)` }, regB);
      for (const s of [0, 250, 500, 750, 1000]) {
        const x = G.AX0 + (s / FULL_S) * wA;
        el('path', { d: `M${x} ${yr} v5`, stroke: `rgba(${COR.gris}, 0.55)` }, regB);
        const tx = el('text', { x, y: yr + 20, 'text-anchor': s === 0 ? 'start' : s === 1000 ? 'end' : 'middle', class: 'r1-marca' }, regB);
        tx.textContent = `${site.fmt(s)}${s === 1000 ? ' s' : ''}`;
      }
      // the playhead
      const cabeca = el('path', { class: 'r1-cabeca', d: `M${G.AX0} ${G.lanes[0] - 6} V${yr}`, stroke: '#c7d2fe', 'stroke-width': 1.6, opacity: 0 }, svg);
      // the badge
      const badge = el('g', { class: 'r1-badge', opacity: 0 }, svg);
      const badgeIn = el('g', { class: 'r1-badge-in' }, badge);
      const bn = el('text', { x: G.badge.x, y: G.badge.y, 'text-anchor': 'end', class: 'r1-badge-n', 'font-size': G.fb }, badgeIn);
      bn.textContent = `\u2265${site.fmt(D.speedup)}\u00d7`;
      const bc = el('text', { x: G.badge.x, y: G.badge.cap, 'text-anchor': 'end', class: 'r1-badge-c' }, badgeIn);
      bc.textContent = t.badge;
      // the ring of the lens on the tick
      const anel = el('circle', { class: 'r1-anel', cx: xTick, cy: yb + hb / 2, r: 17, fill: 'none', stroke: '#c7d2fe', 'stroke-width': 1.6, opacity: 0 }, svg);

      // tips
      const quadro = vista.querySelector('.r1-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('[data-k]');
        if (!alvo) { dica.hidden = true; return; }
        const k = +alvo.dataset.k, L = LANES[k];
        const tempo = L.est ? `\u223c${site.fmt(L.s)} s` : `${site.fmt(L.s, 1)} s`;
        dica.innerHTML = t.dica({ nome: t.nomes[k], tempo, kbs: site.fmt(L.kbs, L.kbs < 10 ? 2 : 0), est: L.est });
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), r = alvo.getBoundingClientRect();
        const x = Math.min(0.9, Math.max(0.1, (ev.clientX - q.left) / q.width)), y = (r.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = (100 * y).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, calc(-100% - 6px))`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });

      return { svg, barraA, lidoA, tick, tickIn, gW, clipR, gA, regA, regB, tA, tB, lanes, cabeca, badge, badgeIn, anel, wA, horasTotal };
    },

    final({ refs: r }) {
      S.a = 1; S.b = 1;
      pintar(r);
      r.clipR.setAttribute('height', G.cunha.y1 - G.cunha.y0 + 4);
      r.anel.setAttribute('opacity', 0.9);
      r.badge.setAttribute('opacity', 1);
      r.lanes.forEach((l) => {
        l.kbs.setAttribute('opacity', 1);
        if (l.L.est) l.seta.setAttribute('opacity', 1); else l.ok.setAttribute('opacity', 1);
      });
    },

    animar({ gsap, refs: r }) {
      const tl = gsap.timeline({ paused: true });
      S.a = 0; S.b = 0;
      gsap.set([r.regA, r.regB, r.tA, r.tB, r.gA], { opacity: 0 });
      gsap.set(r.tick, { opacity: 0 });
      gsap.set(r.tickIn, { scale: 0.2, transformOrigin: '50% 50%' });
      gsap.set(r.badge, { opacity: 0 });
      gsap.set(r.anel, { opacity: 0 });
      r.clipR.setAttribute('height', 0);
      r.lanes.forEach((l) => gsap.set(l.grupo, { opacity: 0 }));
      pintar(r);
      const sinc = () => pintar(r);

      // 1. the whole estimated run of AnonLFI v2.0 on one linear axis
      tl.to([r.gA, r.regA, r.tA], { opacity: 1, duration: 0.5, stagger: 0.08 }, 0);
      tl.to(S, { a: 1, duration: 3.7, ease: 'power1.inOut', onUpdate: sinc }, 0.45);
      // AnonShield standalone is done almost at once, a tick on that same axis
      tl.to(r.tick, { opacity: 1, duration: 0.2 }, 0.62);
      tl.to(r.tickIn, { scale: 1, duration: 0.5, ease: 'back.out(3)' }, 0.62);
      tl.fromTo(r.tickIn.querySelector('.r1-tick-halo'), { scale: 0.4, opacity: 1, transformOrigin: '50% 50%' }, { scale: 2.4, opacity: 0, duration: 0.9, ease: 'power2.out' }, 0.7);

      // 2. the lens opens on the tick
      const T1 = 4.4;
      tl.to(r.anel, { opacity: 0.95, duration: 0.3 }, T1);
      tl.to(r.clipR, { attr: { height: G.cunha.y1 - G.cunha.y0 + 4 }, duration: 0.8, ease: 'power2.inOut' }, T1 + 0.1);
      tl.to([r.tB, r.regB], { opacity: 1, duration: 0.5, stagger: 0.1 }, T1 + 0.5);
      tl.to(r.lanes.map((l) => l.grupo), { opacity: 1, duration: 0.5, stagger: 0.12 }, T1 + 0.6);
      tl.set(r.cabeca, { opacity: 1 }, T1 + 1.3);

      // 3. the three runs on one clock over the first 1,000 s
      const DB = 3.1;
      tl.to(S, { b: 1, duration: DB, ease: 'none', onUpdate: sinc }, T1 + 1.4);
      tl.to(r.cabeca, { opacity: 0, duration: 0.3 }, T1 + 1.4 + DB);
      r.lanes.forEach((l, k) => {
        if (k === 0) return;
        const quando = T1 + 1.4 + (l.L.s / FULL_S) * DB;
        tl.to(l.ok, { opacity: 1, duration: 0.2 }, quando);
        tl.fromTo(l.okIn, { scale: 0.2, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.45, ease: 'back.out(3)' }, quando);
        tl.to(l.kbs, { opacity: 1, duration: 0.4 }, quando + 0.1);
      });
      const tf = T1 + 1.4 + DB + 0.1;
      tl.to(r.lanes[0].seta, { opacity: 1, duration: 0.3 }, tf);
      tl.to(r.lanes[0].kbs, { opacity: 1, duration: 0.4 }, tf);

      // 4. the speedup
      tl.to(r.badge, { opacity: 1, duration: 0.3 }, tf + 0.5);
      tl.fromTo(r.badgeIn, { scale: 0.6, transformOrigin: '100% 100%' }, { scale: 1, duration: 0.55, ease: 'back.out(2.4)' }, tf + 0.5);
      return tl;
    },
  };

  ligar(figura, site, cfg);
}
