// Result 2. A dot field for every version in Table 8. One dot is one entity occurrence of the 67-record validation set,
// so the number of dots of each colour is the paper's count: indigo for the occurrences pseudonymized correctly (TP),
// red for the ones left exposed (FN), amber for the ones pseudonymized without need (FP). A sweep colours the dots
// block by block, and the recall and F1 under each field count up with it. The dots are grouped by outcome, they are not
// placed where the entities occur. Numbers are the paper's (Table 8 and Section 4.2).
import { ligar, esc } from './cap-base.js';

const DIC = {
  en: {
    leg: ['Pseudonymized correctly (TP)', 'Left exposed (FN)', 'Pseudonymized without need (FP)'],
    nomes: { v1: 'AnonLFI v1.0', v2: 'AnonLFI v2.0', presidio: 'AnonShield presidio', filtered: 'AnonShield filtered / hybrid', standalone: 'AnonShield standalone' },
    recall: 'Recall',
    replay: 'Play again',
    legenda: 'One dot is one entity occurrence in the 67-record validation set annotated by three specialists (Table 8). The dots are grouped by outcome, they are not placed where the entities occur.',
    dica: (n) => `<b>${n.nome}</b> <i>TP ${n.tp}, FP ${n.fp}, FN ${n.fn}. Precision ${n.prec}%, Recall ${n.rec}%, F1 ${n.f1}%.</i>`,
    alt: 'Five fields of dots, one per version, where each dot is one entity occurrence in the validation set. AnonLFI v1.0 leaves most dots exposed, with Recall of 18.8% and F1 of 23.8%. AnonLFI v2.0 reaches Recall of 40.7% and F1 of 54.2%. AnonShield presidio reaches Recall of 96.4% and F1 of 82.4%, with 286 dots pseudonymized without need. AnonShield filtered and hybrid reach Recall of 96.4% and F1 of 94.2%, with 27 dots left exposed. AnonShield standalone reaches Recall of 96.1% and F1 of 93.8%.',
  },
  pt: {
    leg: ['Pseudonimizado corretamente (TP)', 'Deixado exposto (FN)', 'Pseudonimizado sem necessidade (FP)'],
    nomes: { v1: 'AnonLFI v1.0', v2: 'AnonLFI v2.0', presidio: 'AnonShield presidio', filtered: 'AnonShield filtered / hybrid', standalone: 'AnonShield standalone' },
    recall: 'Recall',
    replay: 'Ver de novo',
    legenda: 'Cada ponto é uma ocorrência de entidade no conjunto de validação de 67 registros anotado por três especialistas (Tabela 8). Os pontos estão agrupados por resultado, não ficam onde as entidades ocorrem.',
    dica: (n) => `<b>${n.nome}</b> <i>TP ${n.tp}, FP ${n.fp}, FN ${n.fn}. Precisão ${n.prec}%, Recall ${n.rec}%, F1 ${n.f1}%.</i>`,
    alt: 'Cinco campos de pontos, um por versão, em que cada ponto é uma ocorrência de entidade no conjunto de validação. O AnonLFI v1.0 deixa a maioria dos pontos expostos, com Recall de 18,8% e F1 de 23,8%. O AnonLFI v2.0 chega a Recall de 40,7% e F1 de 54,2%. O AnonShield presidio chega a Recall de 96,4% e F1 de 82,4%, com 286 pontos pseudonimizados sem necessidade. O AnonShield filtered e o hybrid chegam a Recall de 96,4% e F1 de 94,2%, com 27 pontos deixados expostos. O AnonShield standalone chega a Recall de 96,1% e F1 de 93,8%.',
  },
  es: {
    leg: ['Seudonimizado correctamente (TP)', 'Dejado expuesto (FN)', 'Seudonimizado sin necesidad (FP)'],
    nomes: { v1: 'AnonLFI v1.0', v2: 'AnonLFI v2.0', presidio: 'AnonShield presidio', filtered: 'AnonShield filtered / hybrid', standalone: 'AnonShield standalone' },
    recall: 'Recall',
    replay: 'Ver otra vez',
    legenda: 'Cada punto es una ocurrencia de entidad en el conjunto de validación de 67 registros anotado por tres especialistas (Tabla 8). Los puntos están agrupados por resultado, no están donde ocurren las entidades.',
    dica: (n) => `<b>${n.nome}</b> <i>TP ${n.tp}, FP ${n.fp}, FN ${n.fn}. Precisión ${n.prec}%, Recall ${n.rec}%, F1 ${n.f1}%.</i>`,
    alt: 'Cinco campos de puntos, uno por versión, donde cada punto es una ocurrencia de entidad en el conjunto de validación. AnonLFI v1.0 deja la mayoría de los puntos expuestos, con Recall de 18,8% y F1 de 23,8%. AnonLFI v2.0 llega a Recall de 40,7% y F1 de 54,2%. AnonShield presidio llega a Recall de 96,4% y F1 de 82,4%, con 286 puntos seudonimizados sin necesidad. AnonShield filtered e hybrid llegan a Recall de 96,4% y F1 de 94,2%, con 27 puntos dejados expuestos. AnonShield standalone llega a Recall de 96,1% y F1 de 93,8%.',
  },
};

const CORES = { tp: [129, 140, 248], fn: [248, 113, 113], fp: [251, 191, 36], vazio: [166, 170, 198] };
const rgba = (c, a) => `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${a})`;

export function iniciar(figura, site) {
  const LINHAS = site.fatos.accuracy.rows;
  let blocos = [];
  let dpr = 1;

  function desenhar(b) {
    const { ctx, cv, n, cols, pitch, tp, fn } = b;
    const w = cv.width, h = cv.height;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const frente = b.p.v * n;
    const r = pitch * 0.37;
    for (let i = 0; i < n; i++) {
      const c = i % cols, l = Math.floor(i / cols);
      const x = (c + 0.5) * pitch, y = (l + 0.5) * pitch;
      let cor, a = 1, rr = r;
      if (i < frente) {
        const tipo = i < tp ? 'tp' : i < tp + fn ? 'fn' : 'fp';
        cor = CORES[tipo];
        if (tipo === 'fn') rr = r * 1.14;
        const d = frente - i;
        if (d < 16 && b.p.v < 1) { const k = 1 - d / 16; cor = cor.map((v) => Math.round(v + (255 - v) * k * 0.8)); }
      } else { cor = CORES.vazio; a = 0.2; }
      ctx.fillStyle = rgba(cor, a);
      ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.2832); ctx.fill();
    }
  }

  function atualizarNumeros(b) {
    const v = b.p.v;
    b.recN.textContent = site.fmt(b.row.rec * v, 1);
    b.f1N.textContent = site.fmt(b.row.f1 * v, 1);
  }

  const cfg = {
    nome: 'r2', css: ['cap-r2'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 700 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t }) {
      dpr = Math.min(window.devicePixelRatio || 1, 3);
      vista.innerHTML = `
        <ul class="r2-leg" aria-hidden="true">
          ${t.leg.map((x, i) => `<li><i class="r2-pt r2-pt-${['tp', 'fn', 'fp'][i]}"></i>${esc(x)}</li>`).join('')}
        </ul>
        <div class="r2-grade">
          ${LINHAS.map((r, i) => `
            <button type="button" class="r2-bloco r2-b-${r.k}" data-i="${i}">
              <span class="r2-nome">${esc(t.nomes[r.k])}</span>
              <span class="r2-campo"><canvas class="r2-cv"></canvas></span>
              <span class="r2-met">
                <span class="r2-rec"><b class="r2-rec-n cc-num"></b><i>%</i><small>${esc(t.recall)}</small></span>
                <span class="r2-f1">F1 <b class="cc-num"></b>%</span>
              </span>
              <span class="r2-cont"><span class="r2-c-tp">TP ${site.fmt(r.tp)}</span><span class="r2-c-fn">FN ${site.fmt(r.fn)}</span><span class="r2-c-fp">FP ${site.fmt(r.fp)}</span></span>
            </button>`).join('')}
        </div>
        <div class="cc-dica" role="tooltip" hidden></div>`;
      const grade = vista.querySelector('.r2-grade');
      const dica = vista.querySelector('.cc-dica');
      blocos = [...vista.querySelectorAll('.r2-bloco')].map((bt, i) => {
        const row = LINHAS[i];
        const cv = bt.querySelector('.r2-cv');
        const campoW = Math.max(60, bt.querySelector('.r2-campo').getBoundingClientRect().width);
        const cols = Math.max(20, Math.min(40, Math.round(campoW / 5.2)));
        const n = row.tp + row.fn + row.fp;
        const pitch = campoW / cols;
        const linhas = Math.ceil(n / cols);
        cv.style.width = campoW + 'px'; cv.style.height = (linhas * pitch) + 'px';
        cv.width = Math.round(campoW * dpr); cv.height = Math.round(linhas * pitch * dpr);
        return { bt, row, cv, ctx: cv.getContext('2d'), n, cols, pitch, tp: row.tp, fn: row.fn, p: { v: 0 }, recN: bt.querySelector('.r2-rec-n'), f1N: bt.querySelector('.r2-f1 b') };
      });
      // every field is as tall as the tallest one, so the numbers below line up
      const alto = Math.max(...blocos.map((b) => b.cv.getBoundingClientRect().height));
      for (const b of blocos) b.bt.querySelector('.r2-campo').style.minHeight = alto + 'px';
      // tip
      const mostrar = (ev) => {
        const bt = ev.target.closest && ev.target.closest('.r2-bloco');
        if (!bt) { dica.hidden = true; return; }
        const row = LINHAS[+bt.dataset.i];
        dica.innerHTML = t.dica({ nome: t.nomes[row.k], tp: site.fmt(row.tp), fp: site.fmt(row.fp), fn: site.fmt(row.fn), prec: site.fmt(row.prec, 1), rec: site.fmt(row.rec, 1), f1: site.fmt(row.f1, 1) });
        dica.hidden = false;
        const q = vista.getBoundingClientRect(), r = bt.getBoundingClientRect();
        const x = (r.left + r.width / 2 - q.left) / q.width;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = ((r.top - q.top + 40) / q.height * 100).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, -100%)`;
      };
      grade.addEventListener('pointermove', mostrar);
      grade.addEventListener('pointerdown', mostrar);
      grade.addEventListener('focusin', mostrar);
      grade.addEventListener('pointerleave', () => { dica.hidden = true; });
      grade.addEventListener('focusout', () => { dica.hidden = true; });
      return { blocos };
    },

    final({ refs }) {
      for (const b of refs.blocos) { b.p.v = 1; desenhar(b); atualizarNumeros(b); }
    },

    animar({ gsap, refs }) {
      const tl = gsap.timeline({ paused: true });
      const todos = refs.blocos;
      for (const b of todos) { b.p.v = 0; desenhar(b); atualizarNumeros(b); }
      const redesenha = () => { for (const b of todos) { desenhar(b); atualizarNumeros(b); } };
      tl.to(todos.map((b) => b.p), { v: 1, duration: 2.6, ease: 'power1.inOut', stagger: 0.7, onUpdate: redesenha }, 0.3);
      tl.fromTo(todos.map((b) => b.bt.querySelector('.r2-cont')), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.7 }, 2.2);
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
