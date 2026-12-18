// Result 3. Where the speed comes from, on a log axis. Top panel, Table 6 (D2, CSV): AnonLFI v2.0 (estimated), then the
// AnonShield presidio and standalone strategies without and with the schema-aware config. Each AnonShield bar drops
// from the one before it, and two chips per row show the stages that run: Presidio (bypassed by standalone) and NER
// inference (bypassed by the config). Dashed spans between bars carry the speedups the paper states, which on a log
// axis are exactly the distances. Bottom panel, Table 7 (D3, CSV): standalone with a GPU and on CPU only against
// AnonLFI v2.0 (estimated). Numbers are the paper's (Tables 6 and 7 and Section 4.1).
import { ligar } from './cap-base.js';

const DIC = {
  en: {
    nomes: { v2: 'AnonLFI v2.0 (est.)', pr: 'AnonShield presidio', st: 'AnonShield standalone' },
    sub: { no: 'no config', cfg: 'with config', gpu: 'GPU', cpu: 'CPU only' },
    chips: ['Presidio', 'NER inference'],
    t1: 'D2, CSV, 419.72 MB, 70,951 records', t2: 'D3, CSV, 247.45 MB, standalone', log: 'log scale, seconds',
    replay: 'Play again',
    legenda: 'The axis is logarithmic, so the distance between two bars is their ratio, and the dashed spans carry the speedups the paper reports for CSV. A struck chip is a stage that the run bypasses. AnonLFI v2.0 times are estimated lower bounds.',
    dica: (n) => `<b>${n.nome}${n.sub ? ', ' + n.sub : ''}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimated in the paper.' : '.'}</i>`,
    alt: 'Two log-scale panels of CSV runtimes. For D2, AnonLFI v2.0 is estimated at no less than 437,335 seconds. AnonShield presidio takes 2,520.7 seconds and AnonShield standalone, which bypasses Presidio, takes 588.5 seconds, at least 743 times faster than AnonLFI v2.0. With the schema-aware config, which bypasses NER inference, presidio takes 13.42 seconds and standalone 12.55 seconds, at 34,341 KB/s, a gain of 46.9 times over full NER inference. For D3, AnonLFI v2.0 is estimated at no less than 257,835 seconds, standalone with a GPU takes 73.0 seconds, at least 3,532 times faster, and standalone on CPU only takes 481.5 seconds, at least 535 times faster.',
  },
  pt: {
    nomes: { v2: 'AnonLFI v2.0 (est.)', pr: 'AnonShield presidio', st: 'AnonShield standalone' },
    sub: { no: 'sem config', cfg: 'com config', gpu: 'GPU', cpu: 'só CPU' },
    chips: ['Presidio', 'Inferência NER'],
    t1: 'D2, CSV, 419,72 MB, 70.951 registros', t2: 'D3, CSV, 247,45 MB, standalone', log: 'escala log, segundos',
    replay: 'Ver de novo',
    legenda: 'O eixo é logarítmico, então a distância entre duas barras é a razão entre elas, e os trechos tracejados trazem as acelerações que o artigo relata para CSV. Um chip riscado é uma etapa que a execução dispensa. Os tempos do AnonLFI v2.0 são limites inferiores estimados.',
    dica: (n) => `<b>${n.nome}${n.sub ? ', ' + n.sub : ''}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimado no artigo.' : '.'}</i>`,
    alt: 'Dois painéis em escala logarítmica com os tempos de CSV. No D2, o AnonLFI v2.0 é estimado em no mínimo 437.335 segundos. O AnonShield presidio leva 2.520,7 segundos e o AnonShield standalone, que dispensa o Presidio, leva 588,5 segundos, pelo menos 743 vezes mais rápido que o AnonLFI v2.0. Com a configuração orientada ao esquema, que dispensa a inferência do NER, o presidio leva 13,42 segundos e o standalone 12,55 segundos, a 34.341 KB/s, um ganho de 46,9 vezes sobre a inferência completa do NER. No D3, o AnonLFI v2.0 é estimado em no mínimo 257.835 segundos, o standalone com GPU leva 73,0 segundos, pelo menos 3.532 vezes mais rápido, e o standalone só com CPU leva 481,5 segundos, pelo menos 535 vezes mais rápido.',
  },
  es: {
    nomes: { v2: 'AnonLFI v2.0 (est.)', pr: 'AnonShield presidio', st: 'AnonShield standalone' },
    sub: { no: 'sin config', cfg: 'con config', gpu: 'GPU', cpu: 'solo CPU' },
    chips: ['Presidio', 'Inferencia NER'],
    t1: 'D2, CSV, 419,72 MB, 70.951 registros', t2: 'D3, CSV, 247,45 MB, standalone', log: 'escala log, segundos',
    replay: 'Ver otra vez',
    legenda: 'El eje es logarítmico, así que la distancia entre dos barras es su razón, y los tramos discontinuos llevan las aceleraciones que el artículo informa para CSV. Un chip tachado es una etapa que la ejecución omite. Los tiempos de AnonLFI v2.0 son cotas inferiores estimadas.',
    dica: (n) => `<b>${n.nome}${n.sub ? ', ' + n.sub : ''}</b> <i>${n.tempo}, ${n.kbs} KB/s${n.est ? '. Estimado en el artículo.' : '.'}</i>`,
    alt: 'Dos paneles en escala logarítmica con los tiempos de CSV. En D2, AnonLFI v2.0 se estima en no menos de 437.335 segundos. AnonShield presidio tarda 2.520,7 segundos y AnonShield standalone, que prescinde de Presidio, tarda 588,5 segundos, al menos 743 veces más rápido que AnonLFI v2.0. Con la configuración orientada al esquema, que prescinde de la inferencia del NER, presidio tarda 13,42 segundos y standalone 12,55 segundos, a 34.341 KB/s, una ganancia de 46,9 veces sobre la inferencia completa del NER. En D3, AnonLFI v2.0 se estima en no menos de 257.835 segundos, standalone con GPU tarda 73,0 segundos, al menos 3.532 veces más rápido, y standalone solo con CPU tarda 481,5 segundos, al menos 535 veces más rápido.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
const COR = { claro: '129, 140, 248', indigo: '99, 102, 241', gris: '166, 170, 198' };
const L0 = 0, L1 = 6;                    // log10 of the first and last gridline, in seconds

function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return {
      W: 850, H: 496, AX0: 312, AX1: 682, largo: true,
      p1: { tit: 16, y0: 36, pitch: 50, h: 32 }, p2: { tit: 304, y0: 322, pitch: 48, h: 32 }, eixo: 462, chipX: 190,
    };
  }
  return {
    W: 440, H: 724, AX0: 10, AX1: 430, largo: false,
    p1: { tit: 14, y0: 50, pitch: 76, h: 18 }, p2: { tit: 430, y0: 468, pitch: 66, h: 18 }, eixo: 660,
  };
}

export function iniciar(figura, site) {
  const A = site.fatos.d2.csv, B = site.fatos.d3.csv;
  const P1 = [
    { k: 'v2', nome: 'v2', s: A.v2.s, kbs: A.v2.kbs, est: true, dec: 0 },
    { k: 'pr', nome: 'pr', sub: 'no', s: A.presidio.s, kbs: A.presidio.kbs, chips: [1, 1], dec: 1 },
    { k: 'st', nome: 'st', sub: 'no', s: A.standalone.s, kbs: A.standalone.kbs, chips: [0, 1], dec: 1 },
    { k: 'prc', nome: 'pr', sub: 'cfg', s: A.presidioCfg.s, kbs: A.presidioCfg.kbs, chips: [1, 0], dec: 2 },
    { k: 'stc', nome: 'st', sub: 'cfg', s: A.standaloneCfg.s, kbs: A.standaloneCfg.kbs, chips: [0, 0], dec: 2 },
  ];
  const P2 = [
    { k: 'v2b', nome: 'v2', s: B.v2.s, kbs: B.v2.kbs, est: true, dec: 0 },
    { k: 'gpu', nome: 'st', sub: 'gpu', s: B.gpu.s, kbs: B.gpu.kbs, dec: 1 },
    { k: 'cpu', nome: 'st', sub: 'cpu', s: B.cpu.s, kbs: B.cpu.kbs, dec: 1 },
  ];
  // spans between bars: [from row, to row, label], in the order they are drawn
  const SPANS1 = [{ de: 2, ate: 0, v: A.speedup, pre: '\u2265', dec: 0 }, { de: 4, ate: 2, v: A.configGain, pre: '', dec: 1 }];
  const SPANS2 = [{ de: 1, ate: 0, v: B.speedGpu, pre: '\u2265', dec: 0 }, { de: 2, ate: 0, v: B.speedCpu, pre: '\u2265', dec: 0 }];
  let G = null;

  const cfg = {
    nome: 'r3', css: ['cap-r3'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 640 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      G = geometria(bucket);
      const wA = G.AX1 - G.AX0;
      const px = (s) => G.AX0 + ((Math.log10(s) - L0) / (L1 - L0)) * wA;
      vista.innerHTML = `
        <div class="r3-quadro">
          <svg class="r3-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>`;
      const svg = vista.querySelector('.r3-svg');
      const defs = el('defs', {}, svg);
      const hatch = el('pattern', { id: 'r3-hach', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, defs);
      el('rect', { width: 8, height: 8, fill: `rgba(${COR.gris}, 0.16)` }, hatch);
      el('rect', { width: 4, height: 8, fill: `rgba(${COR.gris}, 0.5)` }, hatch);
      const gp = el('linearGradient', { id: 'r3-prata', x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
      el('stop', { offset: 0, 'stop-color': '#6366f1' }, gp);
      el('stop', { offset: 1, 'stop-color': '#a5b4fc' }, gp);

      const topo = G.p1.y0 - 12, base = G.eixo;
      // decade gridlines and labels
      const gGrade = el('g', { class: 'r3-eixo' }, svg);
      const passo = G.largo ? 1 : 2;
      for (let e = L0; e <= L1; e++) {
        const x = G.AX0 + ((e - L0) / (L1 - L0)) * wA;
        el('path', { d: `M${x} ${topo} V${base}`, stroke: `rgba(${COR.gris}, ${e === L0 ? 0.3 : 0.14})`, 'stroke-width': 1 }, gGrade);
        if ((e - L0) % passo === 0 && !(G.largo && e === L1 - 1)) {
          const tx = el('text', { x, y: base + 19, 'text-anchor': e === L1 ? 'end' : e === L0 ? 'start' : 'middle', class: 'r3-marca' }, gGrade);
          tx.textContent = `${site.fmt(Math.pow(10, e))}${e === L1 || e === L0 ? '\u2009s' : ''}`;
        }
      }
      el('path', { d: `M${G.AX0} ${base} H${G.AX1}`, stroke: `rgba(${COR.gris}, 0.45)` }, gGrade);
      const logTxt = el('text', { x: G.AX1, y: G.largo ? G.p1.tit : base + 44, 'text-anchor': 'end', class: 'r3-tit r3-tit-log' }, gGrade);
      logTxt.textContent = t.log;
      const t1 = el('text', { x: G.largo ? 0 : 10, y: G.p1.tit, class: 'r3-tit' }, svg); t1.textContent = t.t1;
      const t2 = el('text', { x: G.largo ? 0 : 10, y: G.p2.tit, class: 'r3-tit' }, svg); t2.textContent = t.t2;
      // a thin rule between the two panels
      el('path', { d: `M${G.largo ? 0 : 10} ${G.p2.tit - 18} H${G.W - (G.largo ? 0 : 10)}`, stroke: `rgba(${COR.gris}, 0.2)`, 'stroke-dasharray': '2 5' }, svg);

      const todas = [];
      const monta = (lista, P, spans) => {
        const gP = el('g', { class: 'r3-painel' }, svg);
        const linhas = lista.map((R, i) => {
          const y = P.y0 + i * P.pitch, h = P.h;
          const g = el('g', { class: 'r3-linha r3-l-' + R.k, 'data-r': todas.length }, gP);
          // name
          const nome = el('text', { class: 'r3-nome' + (R.nome === 'st' ? ' r3-nome-st' : ''), x: G.largo ? 0 : G.AX0, y: G.largo ? y + (R.sub ? 14 : h / 2 + 5) : y - 8 }, g);
          nome.textContent = t.nomes[R.nome];
          if (R.sub && G.largo) {
            const sub = el('text', { class: 'r3-sub', x: 0, y: y + 29 }, g);
            sub.textContent = t.sub[R.sub];
          } else if (R.sub) {
            const ts = el('tspan', { class: 'r3-sub', dx: 9 }, nome);
            ts.textContent = t.sub[R.sub];
          }
          el('rect', { x: G.AX0, y, width: wA, height: h, rx: 4, fill: `rgba(${COR.gris}, 0.05)` }, g);
          const x1 = px(R.s);
          const fill = R.nome === 'v2' ? 'url(#r3-hach)' : R.nome === 'pr' ? `rgba(${COR.indigo}, 0.62)` : 'url(#r3-prata)';
          const barra = el('rect', { class: 'r3-barra', x: G.AX0, y, width: x1 - G.AX0, height: h, rx: 4, fill, stroke: R.nome === 'v2' ? `rgba(${COR.gris}, 0.55)` : 'none' }, g);
          const dado = el('g', { class: 'r3-dado' }, g);
          const tempo = el('text', { class: 'r3-tempo' + (R.nome === 'st' ? ' r3-tempo-st' : ''), x: G.largo ? G.W : G.AX1, y: G.largo ? y + 15 : y - 8, 'text-anchor': 'end' }, dado);
          tempo.textContent = `${R.est ? '\u2265' : ''}${site.fmt(R.s, R.dec)}\u2009s`;
          const kbs = el('text', { class: 'r3-kbs', x: G.largo ? G.W : G.AX1, y: G.largo ? y + 31 : y + h + 15, 'text-anchor': 'end' }, dado);
          kbs.textContent = `${site.fmt(R.kbs, R.kbs < 10 ? 2 : 0)} KB/s`;
          // chips (Presidio, NER inference)
          const chips = [];
          if (R.chips) {
            R.chips.forEach((on, c) => {
              const cwm = G.largo ? 6.7 : 7.9;           // width of one character of the chip font
              const cw = t.chips[c].length * cwm + 14;
              // the wide chips stack in two lines, the narrow ones sit side by side under the bar
              const gx = G.largo ? G.chipX : G.AX0 + (c ? t.chips[0].length * cwm + 14 + 10 : 0);
              const gy = G.largo ? y + c * 17 : y + h + 8;
              const chip = el('g', { class: 'r3-chip' + (on ? ' on' : ' off'), transform: `translate(${gx} ${gy})` }, g);
              el('rect', { width: cw, height: 15, rx: 4 }, chip);
              const ct = el('text', { x: 7, y: 11, class: 'r3-chip-t' }, chip); ct.textContent = t.chips[c];
              chips.push({ chip, on });
            });
          }
          const hit = el('rect', { x: 0, y: y - (G.largo ? 5 : 22), width: G.W, height: h + (G.largo ? 10 : 36), fill: 'transparent' }, g);
          const reg = { R, y, h, g, barra, x1, tempo, kbs, dado, chips, nome, i };
          todas.push(reg);
          return reg;
        });
        // spans: a dashed double arrow between the ends of two bars, labelled with the speedup
        const sp = spans.map((S) => {
          const a = linhas[S.de], b = linhas[S.ate];
          const ya = a.y + a.h / 2, xa = a.x1 + 3, xb = b.x1 - 3;
          const g = el('g', { class: 'r3-span' }, gP);
          if (S.de === 4) { // a faint guide from the bar above, so the span reads against its end
            el('path', { d: `M${b.x1} ${b.y + b.h} V${a.y}`, stroke: `rgba(${COR.claro}, 0.5)`, 'stroke-width': 1, 'stroke-dasharray': '2 3' }, g);
          }
          el('path', { d: `M${xa} ${ya} H${xb}`, stroke: '#c7d2fe', 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, g);
          el('path', { d: `M${xa + 6} ${ya - 4} L${xa} ${ya} L${xa + 6} ${ya + 4}`, fill: 'none', stroke: '#c7d2fe', 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
          el('path', { d: `M${xb - 6} ${ya - 4} L${xb} ${ya} L${xb - 6} ${ya + 4}`, fill: 'none', stroke: '#c7d2fe', 'stroke-width': 1.4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
          const rotulo = `${S.pre}${site.fmt(S.v, S.dec)}\u00d7`;
          const lw = rotulo.length * 8.8 + 16;
          const gl = el('g', { class: 'r3-span-r' }, g);
          el('rect', { x: (xa + xb) / 2 - lw / 2, y: ya - 11, width: lw, height: 22, rx: 11, fill: '#161a33', stroke: 'rgba(129, 140, 248, 0.7)' }, gl);
          const tx = el('text', { x: (xa + xb) / 2, y: ya + 5, 'text-anchor': 'middle', class: 'r3-span-t' }, gl); tx.textContent = rotulo;
          return { g, gl };
        });
        return { linhas, sp };
      };
      const m1 = monta(P1, G.p1, SPANS1);
      const m2 = monta(P2, G.p2, SPANS2);

      // tips
      const quadro = vista.querySelector('.r3-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('[data-r]');
        if (!alvo) { dica.hidden = true; return; }
        const r = todas[+alvo.dataset.r], R = r.R;
        dica.innerHTML = t.dica({ nome: t.nomes[R.nome], sub: R.sub ? t.sub[R.sub] : '', tempo: `${R.est ? '\u2265' : ''}${site.fmt(R.s, R.dec)} s`, kbs: site.fmt(R.kbs, R.kbs < 10 ? 2 : 0), est: R.est });
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), b = alvo.getBoundingClientRect();
        const x = Math.min(0.9, Math.max(0.1, (ev.clientX - q.left) / q.width)), y = (b.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = (100 * y).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, calc(-100% - 4px))`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });

      return { svg, m1, m2, todas, gGrade, t1, t2 };
    },

    final() { /* the drawn state is the finished one */ },

    animar({ gsap, refs: r }) {
      const tl = gsap.timeline({ paused: true });
      const wA = G.AX1 - G.AX0;
      gsap.set([r.gGrade, r.t1, r.t2], { opacity: 0 });
      const aLigar = () => { for (const l of r.todas) for (const c of l.chips) { c.chip.classList.remove('off'); c.chip.classList.add('on'); } };
      aLigar();
      tl.call(aLigar, null, 0.01);
      for (const l of r.todas) gsap.set(l.dado, { opacity: 0 });
      for (const m of [r.m1, r.m2]) for (const s of m.sp) gsap.set(s.g, { opacity: 0 });
      tl.to([r.gGrade, r.t1], { opacity: 1, duration: 0.5, stagger: 0.1 }, 0);

      // top panel: v2.0 and presidio grow from the left, every other AnonShield bar drops from the bar it comes from
      const L = r.m1.linhas;
      const origem = { 2: 1, 3: 1, 4: 2 };
      let t0 = 0.4;
      L.forEach((l, i) => {
        const wFim = l.x1 - G.AX0;
        const w0 = origem[i] !== undefined ? L[origem[i]].x1 - G.AX0 : 0;
        const dur = i === 0 ? 1.0 : i === 1 ? 0.9 : 0.8;
        gsap.set(l.barra, { attr: { width: w0 }, opacity: 0 });
        tl.set(l.barra, { opacity: 1 }, t0);
        tl.to(l.barra, { attr: { width: wFim }, duration: dur, ease: i <= 1 ? 'power2.out' : 'power3.inOut' }, t0);
        tl.to(l.dado, { opacity: 1, duration: 0.4 }, t0 + dur - 0.2);
        // a chip is struck when its stage is bypassed
        l.chips.forEach((c) => { if (!c.on) tl.call(() => { c.chip.classList.remove('on'); c.chip.classList.add('off'); }, null, t0 + 0.1); });
        // the spans that end on this row
        r.m1.sp.forEach((s, k) => {
          if (SPANS1[k].de === i) {
            tl.to(s.g, { opacity: 1, duration: 0.5 }, t0 + dur - 0.1);
            tl.from(s.gl, { scale: 0.5, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.4)' }, t0 + dur + 0.05);
          }
        });
        t0 += dur + (i === 0 ? 0.1 : 0.45);
      });

      // bottom panel
      tl.to(r.t2, { opacity: 1, duration: 0.5 }, t0 + 0.1);
      let t1 = t0 + 0.5;
      r.m2.linhas.forEach((l, i) => {
        gsap.set(l.barra, { attr: { width: 0 } });
        const dur = i === 0 ? 0.9 : 0.8;
        tl.to(l.barra, { attr: { width: l.x1 - G.AX0 }, duration: dur, ease: 'power2.out' }, t1);
        tl.to(l.dado, { opacity: 1, duration: 0.4 }, t1 + dur - 0.2);
        r.m2.sp.forEach((s, k) => {
          if (SPANS2[k].de === i) {
            tl.to(s.g, { opacity: 1, duration: 0.5 }, t1 + dur - 0.1);
            tl.from(s.gl, { scale: 0.5, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.4)' }, t1 + dur + 0.05);
          }
        });
        t1 += dur + 0.3;
      });
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
