// Opening figure. A scan report goes through the five stages of the paper's pipeline (Figure 1). A beam reads the
// report and boxes the identifiers the NER and RegEx stage finds, each one is hashed by HMAC-SHA256 inside the brand
// hexagon and lands in the pseudonymized report as a typed slug, and the entity to slug pair is written to the
// local SQLite database. The same IP address shows up twice and gets the same slug (referential integrity). The first
// line is the paper's own example (100.111.20.23 becomes [IP ADDRESS 48624b5cdc]). Schematic: the report, its other
// values and their slugs are drawn, not data. The three numbers are the abstract's.
import { ligar, esc, contar } from './cap-base.js';

const DIC = {
  en: {
    passos: ['Input Data', 'NER Detection', 'HMAC-SHA256', 'Persistence', 'Output'],
    relatorio: 'Scan report', saida: 'Pseudonymized report', chave: 'secret key', db: 'SQLite', mesmo: 'same pseudonym',
    ate: 'up to',
    n1: 'faster than AnonLFI v2.0. From over 92 hours to under 10 minutes on 550 MB (70,951 records).',
    n2: 'F1 on a validation set annotated by specialists.',
    n3: 'Recall on the same set, the operationally critical metric.',
    esquema: 'Schematic',
    legenda: 'The report and its values are a schematic, except the first line, which is the paper\u2019s own example. The three numbers are the paper\u2019s.',
    replay: 'Play again',
    dicaEnt: '<b>Identifier found.</b> <i>A transformer NER model and 36 RegEx patterns covering 21 entity types find it.</i>',
    dicaNeutro: '<b>Kept as is.</b> <i>Only sensitive values are replaced. The structure and the rest of the record stay.</i>',
    dicaTok: '<b>Pseudonym.</b> <i>An HMAC-SHA256 slug of the entity, with the entity type kept as a prefix.</i>',
    dicaHex: '<b>HMAC-SHA256.</b> <i>Each entity is replaced by a slug computed with an operator-defined secret key.</i>',
    dicaDb: '<b>Local SQLite database.</b> <i>It stores the entity to slug mapping. An administrator holding both the database and the key can re-identify.</i>',
    dicaArco: '<b>Same entity, same pseudonym.</b> <i>Deterministic pseudonyms keep correlated records linked.</i>',
    alt: 'A scan report goes through the five stages of the AnonShield pipeline. A beam reads the report and boxes the identifiers it finds, such as IP addresses, hostnames and URLs. Each one passes through an HMAC-SHA256 hexagon and lands in the pseudonymized report as a typed slug, for example 100.111.20.23 becomes [IP ADDRESS 48624b5cdc]. The same IP address appears twice and gets the same slug. Each entity and slug pair is stored in a local SQLite database. The numbers are up to 738 times faster than AnonLFI v2.0, from over 92 hours to under 10 minutes on 550 MB, with F1 of 94.2% and Recall of 96.4%.',
  },
  pt: {
    passos: ['Entrada de dados', 'Detecção NER', 'HMAC-SHA256', 'Persistência', 'Saída'],
    relatorio: 'Relatório de varredura', saida: 'Relatório pseudonimizado', chave: 'chave secreta', db: 'SQLite', mesmo: 'mesmo pseudônimo',
    ate: 'até',
    n1: 'mais rápido que o AnonLFI v2.0. De mais de 92 horas para menos de 10 minutos em 550 MB (70.951 registros).',
    n2: 'de F1 em um conjunto de validação anotado por especialistas.',
    n3: 'de Recall no mesmo conjunto, a métrica operacionalmente crítica.',
    esquema: 'Esquema',
    legenda: 'O relatório e seus valores são um esquema, exceto a primeira linha, que é o exemplo do próprio artigo. Os três números são os do artigo.',
    replay: 'Ver de novo',
    dicaEnt: '<b>Identificador encontrado.</b> <i>Um modelo NER baseado em transformers e 36 padrões RegEx, que cobrem 21 tipos de entidade, o encontram.</i>',
    dicaNeutro: '<b>Mantido como está.</b> <i>Só os valores sensíveis são trocados. A estrutura e o resto do registro permanecem.</i>',
    dicaTok: '<b>Pseudônimo.</b> <i>Um slug HMAC-SHA256 da entidade, com o tipo da entidade mantido como prefixo.</i>',
    dicaHex: '<b>HMAC-SHA256.</b> <i>Cada entidade é trocada por um slug calculado com uma chave secreta definida pelo operador.</i>',
    dicaDb: '<b>Banco SQLite local.</b> <i>Guarda o mapeamento entre entidade e slug. Um administrador com o banco e a chave pode reidentificar.</i>',
    dicaArco: '<b>Mesma entidade, mesmo pseudônimo.</b> <i>Pseudônimos determinísticos mantêm os registros correlacionados ligados.</i>',
    alt: 'Um relatório de varredura passa pelas cinco etapas do pipeline do AnonShield. Um feixe lê o relatório e marca os identificadores que encontra, como endereços IP, nomes de host e URLs. Cada um passa por um hexágono HMAC-SHA256 e chega ao relatório pseudonimizado como um slug tipado, por exemplo 100.111.20.23 vira [IP ADDRESS 48624b5cdc]. O mesmo endereço IP aparece duas vezes e recebe o mesmo slug. Cada par entidade e slug é guardado em um banco SQLite local. Os números são até 738 vezes mais rápido que o AnonLFI v2.0, de mais de 92 horas para menos de 10 minutos em 550 MB, com F1 de 94,2% e Recall de 96,4%.',
  },
  es: {
    passos: ['Entrada de datos', 'Detección NER', 'HMAC-SHA256', 'Persistencia', 'Salida'],
    relatorio: 'Informe de escaneo', saida: 'Informe seudonimizado', chave: 'clave secreta', db: 'SQLite', mesmo: 'mismo seudónimo',
    ate: 'hasta',
    n1: 'más rápido que AnonLFI v2.0. De más de 92 horas a menos de 10 minutos en 550 MB (70.951 registros).',
    n2: 'de F1 en un conjunto de validación anotado por especialistas.',
    n3: 'de Recall en el mismo conjunto, la métrica operativamente crítica.',
    esquema: 'Esquema',
    legenda: 'El informe y sus valores son un esquema, salvo la primera línea, que es el ejemplo del propio artículo. Los tres números son los del artículo.',
    replay: 'Ver otra vez',
    dicaEnt: '<b>Identificador encontrado.</b> <i>Un modelo NER basado en transformers y 36 patrones RegEx, que cubren 21 tipos de entidad, lo encuentran.</i>',
    dicaNeutro: '<b>Se mantiene tal cual.</b> <i>Solo se reemplazan los valores sensibles. La estructura y el resto del registro permanecen.</i>',
    dicaTok: '<b>Seudónimo.</b> <i>Un slug HMAC-SHA256 de la entidad, con el tipo de entidad como prefijo.</i>',
    dicaHex: '<b>HMAC-SHA256.</b> <i>Cada entidad se reemplaza por un slug calculado con una clave secreta definida por el operador.</i>',
    dicaDb: '<b>Base SQLite local.</b> <i>Guarda la correspondencia entre entidad y slug. Un administrador con la base y la clave puede reidentificar.</i>',
    dicaArco: '<b>Misma entidad, mismo seudónimo.</b> <i>Los seudónimos deterministas mantienen vinculados los registros correlacionados.</i>',
    alt: 'Un informe de escaneo pasa por las cinco etapas del pipeline de AnonShield. Un haz lee el informe y marca los identificadores que encuentra, como direcciones IP, nombres de host y URL. Cada uno pasa por un hexágono HMAC-SHA256 y llega al informe seudonimizado como un slug tipado, por ejemplo 100.111.20.23 se convierte en [IP ADDRESS 48624b5cdc]. La misma dirección IP aparece dos veces y recibe el mismo slug. Cada par entidad y slug se guarda en una base SQLite local. Los números son hasta 738 veces más rápido que AnonLFI v2.0, de más de 92 horas a menos de 10 minutos en 550 MB, con F1 de 94,2% y Recall de 96,4%.',
  },
};

const NS = 'http://www.w3.org/2000/svg';
// the report lines. "t" is the entity type of the value (when it has one), "tok" its slug.
const LINHAS = [
  { l: 'host', v: '100.111.20.23', t: 'IP ADDRESS', tok: '[IP ADDRESS 48624b5cdc]' },
  { l: 'name', v: 'db-prod-01.campus.example', t: 'HOSTNAME', tok: '[HOSTNAME 0c1f9a7e53]' },
  { l: 'product', v: 'Nginx' },
  { l: 'severity', v: 'Medium' },
  { l: 'link', v: 'https://vpn.campus.example', t: 'URL', tok: '[URL 7d3b21e9a4]' },
  { l: 'seen by', v: '100.111.20.23', t: 'IP ADDRESS', tok: '[IP ADDRESS 48624b5cdc]' },
];
const ICONES = ['file-input', 'scan-search', 'key-round', 'database', 'file-check'];
const COR = { ambar: '245, 158, 11', indigo: '99, 102, 241', claro: '129, 140, 248', tinta: '232, 234, 240' };
const SETA = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 6l6 6-6 6"/></svg>';

function el(tag, attrs, pai) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (pai) pai.appendChild(e);
  return e;
}

function geometria(bucket) {
  if (bucket === 'largo') {
    return { W: 1000, H: 332, fs: 14.5, cw: 8.7, sw: 392, sh: 300, head: 36, pad: 18, cols: 9, base0: 62, pitch: 38,
      L: { x: 16, y: 16 }, R: { x: 592, y: 16 }, hex: { x: 500, y: 104, r: 56 }, db: { x: 500, y: 250 },
      rotulo1: 182, rotulo2: 198, dbRot: 304, horizontal: true };
  }
  return { W: 440, H: 636, fs: 14, cw: 8.4, sw: 420, sh: 236, head: 32, pad: 16, cols: 9, base0: 56, pitch: 30.5,
    L: { x: 10, y: 8 }, R: { x: 10, y: 392 }, hex: { x: 168, y: 300, r: 38 }, db: { x: 336, y: 298 },
    rotulo1: 360, rotulo2: 375, dbRot: 346, horizontal: false };
}

export function iniciar(figura, site) {
  const F = site.fatos;
  const cfg = {
    nome: 'abertura', css: ['cap-abertura'], dic: DIC, classe: 'cc-placa',
    bucket: (W) => (W >= 760 ? 'largo' : 'estreito'),
    texto: ({ t }) => ({ alt: t.alt, legenda: t.legenda }),

    montar({ vista, t, bucket }) {
      const G = geometria(bucket);
      const col = (lado) => (lado === 'L' ? G.L : G.R);
      const valorXY = (lado, i) => { const S = col(lado); return { x: S.x + G.pad + G.cols * G.cw, y: S.y + G.base0 + i * G.pitch }; };
      vista.innerHTML = `
        <ol class="ab-passos" aria-hidden="true">
          ${t.passos.map((p, i) => `<li data-p="${i}"><span class="ab-passo-ic">${site.icone(ICONES[i], 16)}</span><span>${esc(p)}</span></li>`).join('<li class="ab-passo-seta" aria-hidden="true">' + SETA + '</li>')}
        </ol>
        <div class="ab-quadro">
          <svg class="ab-svg" viewBox="0 0 ${G.W} ${G.H}" role="presentation" focusable="false"></svg>
          <span class="cc-esquema ab-esquema">${esc(t.esquema)}</span>
          <div class="cc-dica" role="tooltip" hidden></div>
        </div>
        <ul class="ab-numeros">
          <li><button type="button" class="ab-n-linha ab-n-a" data-g="a"><span class="ab-n-num"><span class="ab-pre">${esc(t.ate)}</span><b class="ab-n cc-num"></b><span class="ab-u">\u00d7</span></span><span class="ab-n-txt">${esc(t.n1)}</span></button></li>
          <li><button type="button" class="ab-n-linha ab-n-b" data-g="b"><span class="ab-n-num"><b class="ab-n cc-num"></b><span class="ab-u">%</span></span><span class="ab-n-txt">${esc(t.n2)}</span></button></li>
          <li><button type="button" class="ab-n-linha ab-n-c" data-g="c"><span class="ab-n-num"><b class="ab-n cc-num"></b><span class="ab-u">%</span></span><span class="ab-n-txt">${esc(t.n3)}</span></button></li>
        </ul>`;
      const svg = vista.querySelector('.ab-svg');
      const defs = el('defs', {}, svg);
      const gradFeixe = el('linearGradient', { id: 'ab-feixe', x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      el('stop', { offset: 0, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0 }, gradFeixe);
      el('stop', { offset: 1, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0.34 }, gradFeixe);
      const gradHex = el('radialGradient', { id: 'ab-brilho' }, defs);
      el('stop', { offset: 0, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0.55 }, gradHex);
      el('stop', { offset: 1, 'stop-color': `rgb(${COR.claro})`, 'stop-opacity': 0 }, gradHex);
      const clip = el('clipPath', { id: 'ab-clip-esq' }, defs);
      el('rect', { x: G.L.x, y: G.L.y + G.head, width: G.sw, height: G.sh - G.head, rx: 0 }, clip);

      const gFolhas = el('g', { class: 'ab-folhas' }, svg);
      const gLigacao = el('g', { class: 'ab-ligacao' }, svg);
      const gTextos = el('g', { class: 'ab-textos' }, svg);
      const gHex = el('g', { class: 'ab-hex-g' }, svg);
      const gDb = el('g', { class: 'ab-db-g' }, svg);
      const gArco = el('g', { class: 'ab-arco-g' }, svg);
      const gTokens = el('g', { class: 'ab-tokens' }, svg);
      const gCaixas = el('g', { class: 'ab-caixas' }, svg);
      const gChips = el('g', { class: 'ab-chips' }, svg);
      const gFeixe = el('g', { class: 'ab-feixe-g', 'clip-path': 'url(#ab-clip-esq)' }, svg);

      // the two sheets
      const folha = (lado, titulo) => {
        const S = col(lado);
        const g = el('g', { class: 'ab-folha ab-folha-' + lado }, gFolhas);
        const corpo = el('rect', { class: 'ab-folha-corpo', x: S.x, y: S.y, width: G.sw, height: G.sh, rx: 12, fill: '#0b0e18', stroke: `rgba(${COR.claro}, 0.34)`, 'stroke-width': 1.2 }, g);
        el('path', { d: `M${S.x} ${S.y + G.head} H${S.x + G.sw}`, stroke: `rgba(${COR.claro}, 0.2)`, 'stroke-width': 1 }, g);
        for (let k = 0; k < 3; k++) el('circle', { cx: S.x + 18 + k * 13, cy: S.y + G.head / 2, r: 3.2, fill: `rgba(${COR.claro}, ${0.22 + k * 0.08})` }, g);
        const tt = el('text', { class: 'ab-folha-tit', x: S.x + 70, y: S.y + G.head / 2 + 4.5, 'font-size': 12.5 }, g);
        tt.textContent = titulo;
        return { g, corpo, tit: tt };
      };
      const fe = folha('L', t.relatorio);
      const fd = folha('R', t.saida);
      // check badge of the finished sheet
      const sdx = G.R.x + G.sw - 24, sdy = G.R.y + G.head / 2;
      const selo = el('g', { class: 'ab-selo', transform: `translate(${sdx} ${sdy})` }, gFolhas);
      const seloIn = el('g', { class: 'ab-selo-in' }, selo);
      el('circle', { r: 9.5, fill: 'rgb(34, 197, 94)' }, seloIn);
      el('path', { d: 'M-4.2 0.4 L-1.2 3.4 L4.4 -3', fill: 'none', stroke: '#06210f', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, seloIn);

      // text of both sheets, one line at a time
      const ents = [];
      const neutros = [];
      LINHAS.forEach((ln, i) => {
        for (const lado of ['L', 'R']) {
          const S = col(lado);
          const y = S.y + G.base0 + i * G.pitch;
          const lab = el('text', { x: S.x + G.pad, y, 'font-size': G.fs, class: 'ab-rot' }, gTextos);
          lab.textContent = ln.l;
          if (lado === 'R') lab.setAttribute('class', 'ab-rot ab-rot-d');
        }
        const e = valorXY('L', i), d = valorXY('R', i);
        if (!ln.t) {
          const a = el('text', { x: e.x, y: e.y, 'font-size': G.fs, class: 'ab-val ab-val-n', 'data-tip': 'neutro' }, gTextos);
          a.textContent = ln.v;
          const b = el('text', { x: d.x, y: d.y, 'font-size': G.fs, class: 'ab-val ab-val-n ab-val-d', 'data-tip': 'neutro' }, gTextos);
          b.textContent = ln.v;
          neutros.push(b);
          return;
        }
        // left value (the raw identifier)
        const txt = el('text', { x: e.x, y: e.y, 'font-size': G.fs, class: 'ab-val ab-val-e' }, gTextos);
        txt.textContent = ln.v;
        const bw = ln.v.length * G.cw + 10, bh = G.fs * 1.55;
        const caixaG = el('g', { class: 'ab-caixa', 'data-tip': 'ent' }, gCaixas);
        const caixaIn = el('g', { class: 'ab-caixa-in' }, caixaG);
        el('rect', { class: 'ab-caixa-r', x: e.x - 5, y: e.y - G.fs * 1.08, width: bw, height: bh, rx: 4, fill: `rgba(${COR.ambar}, 0.17)`, stroke: `rgb(${COR.ambar})`, 'stroke-width': 1.4 }, caixaIn);
        const tag = el('g', { class: 'ab-tag' }, caixaIn);
        const tagTxt = el('text', { x: e.x - 5 + bw + 9, y: e.y - G.fs * 0.28, 'text-anchor': 'start', 'font-size': 10, class: 'ab-tag-t' }, tag);
        tagTxt.textContent = ln.t;
        // right slot: dashed placeholder, then the token chip
        const tw = ln.tok.length * G.cw + 10;
        const ph = el('rect', { class: 'ab-ph', x: d.x - 5, y: d.y - G.fs * 1.08, width: tw, height: bh, rx: 4, fill: 'none', stroke: `rgba(${COR.claro}, 0.34)`, 'stroke-width': 1.1, 'stroke-dasharray': '3 3' }, gTextos);
        const tokG = el('g', { class: 'ab-token', transform: `translate(${d.x} ${d.y})`, 'data-tip': 'tok' }, gTokens);
        const tokIn = el('g', { class: 'ab-token-in' }, tokG);
        el('rect', { x: -5, y: -G.fs * 1.08, width: tw, height: bh, rx: 4, fill: `rgba(${COR.indigo}, 0.26)`, stroke: `rgba(${COR.claro}, 0.85)`, 'stroke-width': 1.3 }, tokIn);
        const tk = el('text', { x: 0, y: 0, 'font-size': G.fs, class: 'ab-tok-t' }, tokIn);
        tk.textContent = ln.tok;
        // the raw chip that flies to the hexagon
        const chipG = el('g', { class: 'ab-chip', transform: `translate(${e.x} ${e.y})` }, gChips);
        const chipIn = el('g', { class: 'ab-chip-in' }, chipG);
        el('rect', { x: -5, y: -G.fs * 1.08, width: bw, height: bh, rx: 4, fill: 'rgb(60, 41, 8)', stroke: `rgb(${COR.ambar})`, 'stroke-width': 1.4 }, chipIn);
        const ct = el('text', { x: 0, y: 0, 'font-size': G.fs, class: 'ab-chip-t' }, chipIn);
        ct.textContent = ln.v;
        // centres of the chip and of the slug box, in the sheet's coordinates, so that they shrink around the middle
        const cChip = { x: e.x - 5 + bw / 2, y: e.y - G.fs * 1.08 + bh / 2 };
        const cTok = { x: d.x - 5 + tw / 2, y: d.y - G.fs * 1.08 + bh / 2 };
        ents.push({ i, ln, e, d, txt, caixaG, caixaIn, ph, tokG, tokIn, chipG, chipIn, bw, tw, bh, cChip, cTok });
      });

      // the brand hexagon (flat top, the point to the sides), HMAC-SHA256 in the middle
      const H = G.hex;
      const pontos = (r) => [0, 1, 2, 3, 4, 5].map((k) => { const a = (Math.PI / 3) * k; return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`; }).join(' ');
      const hexG = el('g', { transform: `translate(${H.x} ${H.y})`, 'data-tip': 'hex', class: 'ab-hex' }, gHex);
      const hexIn = el('g', { class: 'ab-hex-in' }, hexG);
      const brilho = el('circle', { class: 'ab-brilho', r: H.r * 1.7, fill: 'url(#ab-brilho)', opacity: 0 }, hexIn);
      el('polygon', { points: pontos(H.r * 1.0), fill: '#0b0e18', stroke: `rgb(${COR.indigo})`, 'stroke-width': H.r * 0.24, 'stroke-linejoin': 'round' }, hexIn);
      const anel = el('polygon', { class: 'ab-hex-anel', points: pontos(H.r * 1.0), fill: 'none', stroke: `rgb(${COR.claro})`, 'stroke-width': 1.4, 'stroke-linejoin': 'round', opacity: 0.7 }, hexIn);
      const chave = el('g', { class: 'ab-chave' }, hexIn);
      const chaveIn = el('g', { class: 'ab-chave-in' }, chave);
      el('circle', { r: H.r * 0.4, fill: 'none', stroke: 'none' }, chaveIn);
      const ke = H.r * 0.68 / 24;
      const ki = el('g', { transform: `scale(${ke.toFixed(4)}) translate(-12 -12)`, fill: 'none', stroke: '#c7d2fe', 'stroke-width': 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, chaveIn);
      ki.innerHTML = window.ICONES_TRACO['key-round'];
      const r1 = el('text', { x: H.x, y: G.rotulo1, 'text-anchor': 'middle', 'font-size': 12.5, class: 'ab-hex-rot' }, gHex);
      r1.textContent = 'HMAC-SHA256';
      const r2 = el('text', { x: H.x, y: G.rotulo2, 'text-anchor': 'middle', 'font-size': 11, class: 'ab-hex-rot2' }, gHex);
      r2.textContent = t.chave;

      // the SQLite cylinder with its three rows
      const D = G.db, dw = 50, dh = 52, ry = 8;
      const dbG = el('g', { transform: `translate(${D.x} ${D.y})`, 'data-tip': 'db', class: 'ab-db' }, gDb);
      el('path', { d: `M${-dw / 2} ${-dh / 2 + ry} V${dh / 2 - ry} A${dw / 2} ${ry} 0 0 0 ${dw / 2} ${dh / 2 - ry} V${-dh / 2 + ry}`, fill: '#0b0e18', stroke: `rgba(${COR.claro}, 0.7)`, 'stroke-width': 1.5 }, dbG);
      el('ellipse', { cx: 0, cy: -dh / 2 + ry, rx: dw / 2, ry, fill: '#141833', stroke: `rgba(${COR.claro}, 0.85)`, 'stroke-width': 1.5 }, dbG);
      const linhasDb = [];
      for (let k = 0; k < 3; k++) {
        const yy = -dh / 2 + ry + 10 + k * 11;
        const rg = el('g', { class: 'ab-db-linha', transform: `translate(0 ${yy})` }, dbG);
        const rgIn = el('g', { class: 'ab-db-linha-in' }, rg);
        el('rect', { x: -17, y: -2.2, width: 11, height: 4.4, rx: 2.2, fill: `rgb(${COR.ambar})` }, rgIn);
        el('rect', { x: -2, y: -2.2, width: 19, height: 4.4, rx: 2.2, fill: `rgb(${COR.claro})` }, rgIn);
        linhasDb.push(rgIn);
      }
      const dbRot = el('text', { x: D.x, y: G.dbRot, 'text-anchor': 'middle', 'font-size': 12, class: 'ab-hex-rot' }, gDb);
      dbRot.textContent = t.db;
      // dashed link hexagon to database
      const hy = G.horizontal ? H.y + H.r * 0.87 : H.y;
      const hx = G.horizontal ? H.x : H.x + H.r;
      const dy = G.horizontal ? D.y - dh / 2 + 2 : D.y;
      const dx = G.horizontal ? D.x : D.x - dw / 2 - 2;
      const ligacao = el('path', { class: 'ab-liga', d: G.horizontal ? `M${hx} ${G.rotulo2 + 8} L${dx} ${dy}` : `M${hx + 2} ${hy} L${dx} ${dy}`, fill: 'none', stroke: `rgba(${COR.claro}, 0.55)`, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, gLigacao);

      // the arc that ties the two equal slugs together
      const [a, b] = ents.filter((x) => x.ln.v === F.example.entity);
      const ax = a.d.x - 5 + a.tw, bx = b.d.x - 5 + b.tw;
      const arcX = Math.max(ax, bx) + (G.horizontal ? 24 : 34);
      const ay = a.d.y - G.fs * 0.36, by = b.d.y - G.fs * 0.36;
      const arcoD = `M${ax + 3} ${ay} H${arcX - 10} Q${arcX} ${ay} ${arcX} ${ay + 10} V${by - 10} Q${arcX} ${by} ${arcX - 10} ${by} H${ax + 3}`;
      const arco = el('path', { class: 'ab-arco', d: arcoD, fill: 'none', stroke: `rgb(${COR.claro})`, 'stroke-width': 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0 }, gArco);
      const arcoRot = el('text', { class: 'ab-arco-t', 'font-size': 10.5, transform: `translate(${arcX + 15} ${(ay + by) / 2}) rotate(-90)`, 'text-anchor': 'middle', opacity: 0 }, gArco);
      arcoRot.textContent = t.mesmo;
      const arcoHit = el('path', { d: arcoD, fill: 'none', stroke: 'transparent', 'stroke-width': 18, 'data-tip': 'arco' }, gArco);

      const nums = [...vista.querySelectorAll('.ab-n')];
      const refs = {
        G, svg, fe, fd, selo: seloIn, ents, neutros, hexG, hexIn, brilho, anel, chaveIn, ligacao, linhasDb, dbG, arco, arcoRot, arcoHit, nums,
        passos: [...vista.querySelectorAll('.ab-passos li[data-p]')],
        linhas: [...vista.querySelectorAll('.ab-n-linha')],
        esquema: vista.querySelector('.ab-esquema'), numeros: vista.querySelector('.ab-numeros'), gFeixe, defs,
      };
      // the beam
      const feixeG = el('g', { class: 'ab-feixe' }, gFeixe);
      el('rect', { x: G.L.x, y: -46, width: G.sw, height: 46, fill: 'url(#ab-feixe)' }, feixeG);
      el('rect', { x: G.L.x, y: -1.5, width: G.sw, height: 3, fill: `rgb(${COR.claro})` }, feixeG);
      refs.feixe = feixeG;
      refs.feixeY0 = G.L.y + G.head;
      refs.feixeY1 = G.L.y + G.sh;

      // numbers light a part of the figure
      for (const bt of refs.linhas) {
        const aceso = () => vista.classList.add('ab-foco-' + bt.dataset.g);
        const apagado = () => vista.classList.remove('ab-foco-' + bt.dataset.g);
        bt.addEventListener('mouseenter', aceso); bt.addEventListener('focus', aceso);
        bt.addEventListener('mouseleave', apagado); bt.addEventListener('blur', apagado);
        bt.addEventListener('click', () => vista.classList.toggle('ab-foco-' + bt.dataset.g));
      }
      // tips
      const quadro = vista.querySelector('.ab-quadro'), dica = vista.querySelector('.cc-dica');
      const mostrar = (ev) => {
        const alvo = ev.target.closest && ev.target.closest('[data-tip]');
        if (!alvo) { dica.hidden = true; return; }
        const sub = { ent: 'dicaEnt', neutro: 'dicaNeutro', tok: 'dicaTok', hex: 'dicaHex', db: 'dicaDb', arco: 'dicaArco' }[alvo.dataset.tip];
        dica.innerHTML = t[sub];
        dica.hidden = false;
        const q = quadro.getBoundingClientRect(), r = alvo.getBoundingClientRect();
        const x = (r.left + r.width / 2 - q.left) / q.width, y = (r.top - q.top) / q.height;
        dica.style.left = (100 * x).toFixed(2) + '%'; dica.style.top = (100 * (y < 0.3 ? (r.bottom - q.top) / q.height : y)).toFixed(2) + '%';
        dica.style.transform = `translate(${x > 0.7 ? '-85%' : x < 0.25 ? '-15%' : '-50%'}, ${y < 0.3 ? '14px' : 'calc(-100% - 10px)'})`;
      };
      quadro.addEventListener('pointermove', mostrar);
      quadro.addEventListener('pointerdown', mostrar);
      quadro.addEventListener('pointerleave', () => { dica.hidden = true; });
      return refs;
    },

    final({ refs }) {
      const { ents, passos, nums, arco, arcoRot, selo, fd, brilho } = refs;
      for (const k of ents) {
        k.caixaG.style.opacity = 0.42;
        k.ph.style.opacity = 0;
        k.chipG.style.opacity = 0;
        k.tokIn.style.opacity = 1;
      }
      arco.style.opacity = 1; arcoRot.style.opacity = 1;
      selo.style.opacity = 1;
      fd.corpo.setAttribute('stroke', 'rgba(129, 140, 248, 0.8)');
      brilho.style.opacity = 0;
      for (const r of refs.linhasDb) { r.style.opacity = 1; }
      passos.forEach((p, i) => { p.classList.toggle('ativo', i === 4); p.classList.toggle('feito', i < 4); });
      nums[0].textContent = site.fmt(F.headline.speedup);
      nums[1].textContent = site.fmt(F.headline.f1, 1);
      nums[2].textContent = site.fmt(F.headline.recall, 1);
    },

    animar({ gsap, refs }) {
      const { G, ents, passos, nums, arco, arcoRot, selo, fd, brilho, hexIn, chaveIn, anel, linhasDb, ligacao, feixe, fe } = refs;
      const tl = gsap.timeline({ paused: true });
      const passo = (k) => passos.forEach((p, i) => { p.classList.toggle('ativo', i === k); p.classList.toggle('feito', i < k); });
      const H = G.hex;
      const baixo = !G.horizontal;

      // starting state
      gsap.set(refs.svg.querySelectorAll('.ab-folha-L'), { opacity: 0, y: 14 });
      gsap.set(refs.svg.querySelectorAll('.ab-folha-R'), { opacity: 0 });
      gsap.set([...refs.svg.querySelectorAll('.ab-textos > *')], { opacity: 0 });
      gsap.set(refs.svg.querySelector('.ab-hex-g'), { opacity: 0 });
      gsap.set(refs.svg.querySelector('.ab-db-g'), { opacity: 0 });
      gsap.set(ligacao, { opacity: 0 });
      gsap.set(refs.esquema, { opacity: 0 });
      gsap.set(refs.numeros, { opacity: 0.3 });
      gsap.set(selo, { opacity: 0, scale: 0.2, transformOrigin: '50% 50%' });
      gsap.set(arco, { opacity: 0 }); gsap.set(arcoRot, { opacity: 0 });
      gsap.set(linhasDb, { opacity: 0, scaleX: 0, transformOrigin: '0% 50%' });
      gsap.set(brilho, { opacity: 0 });
      gsap.set(feixe, { y: refs.feixeY0, opacity: 0 });
      nums[0].textContent = site.fmt(0); nums[1].textContent = site.fmt(0, 1); nums[2].textContent = site.fmt(0, 1);
      fd.corpo.setAttribute('stroke', 'rgba(129, 140, 248, 0.34)');
      for (const k of ents) {
        gsap.set(k.caixaIn, { opacity: 0, scaleX: 0, transformOrigin: '0% 50%' });
        gsap.set(k.tokIn, { opacity: 0 });
        gsap.set(k.chipIn, { opacity: 0 });
        gsap.set(k.ph, { opacity: 0 });
      }
      tl.call(() => passo(-1), null, 0);

      // 1. the report comes in (Input Data)
      tl.to(refs.svg.querySelectorAll('.ab-folha-L'), { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 0.1);
      tl.to(refs.svg.querySelectorAll('.ab-folha-R'), { opacity: 1, duration: 0.6 }, 0.3);
      tl.to([...refs.svg.querySelectorAll('.ab-textos > *')].filter((n) => !n.classList.contains('ab-ph')), { opacity: 1, duration: 0.5, stagger: 0.012 }, 0.4);
      tl.to(refs.esquema, { opacity: 1, duration: 0.5 }, 0.8);
      tl.call(() => passo(0), null, 0.2);
      for (const k of ents) tl.to(k.ph, { opacity: 1, duration: 0.4 }, 0.9);

      // 2. the beam reads the report and boxes every identifier (NER Detection)
      const T0 = 1.1, DUR = 1.6;
      tl.call(() => passo(1), null, T0);
      tl.set(feixe, { y: refs.feixeY0, opacity: 1 }, T0);
      tl.to(feixe, { y: refs.feixeY1 + 46, duration: DUR, ease: 'none' }, T0);
      tl.to(feixe, { opacity: 0, duration: 0.2 }, T0 + DUR);
      for (const k of ents) {
        const f = (k.e.y - refs.feixeY0) / (refs.feixeY1 - refs.feixeY0);
        tl.to(k.caixaIn, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, T0 + f * DUR);
      }

      // 3. each identifier goes through the hexagon and comes out as a slug (HMAC-SHA256, Persistence)
      const T1 = T0 + DUR + 0.35;
      tl.call(() => passo(2), null, T1);
      tl.to(refs.svg.querySelector('.ab-hex-g'), { opacity: 1, duration: 0.4 }, T1 - 0.2);
      tl.to(refs.svg.querySelector('.ab-db-g'), { opacity: 1, duration: 0.4 }, T1 - 0.1);
      tl.to(ligacao, { opacity: 1, duration: 0.3 }, T1);
      const vistos = new Set();
      let linhaDb = 0;
      ents.forEach((k, n) => {
        const t0 = T1 + 0.2 + n * 0.85;
        const rel = { x: H.x - k.cChip.x, y: H.y - k.cChip.y };   // chip centre to the hexagon centre
        const sai = { x: H.x - k.cTok.x, y: H.y - k.cTok.y };     // slug centre at the hexagon centre to its slot
        tl.set(k.chipIn, { opacity: 1, x: 0, y: 0, scale: 1, transformOrigin: '50% 50%' }, t0);
        tl.to(k.caixaG, { opacity: 0.42, duration: 0.3 }, t0);
        tl.to(k.chipIn, { x: rel.x, y: rel.y, scale: 0.4, duration: 0.5, ease: 'power2.in' }, t0);
        tl.to(k.chipIn, { opacity: 0, duration: 0.1 }, t0 + 0.44);
        // hexagon pulse and key turn
        tl.to(hexIn, { scale: 1.1, duration: 0.14, ease: 'power2.out', transformOrigin: '50% 50%' }, t0 + 0.46);
        tl.to(hexIn, { scale: 1, duration: 0.3, ease: 'power2.inOut' }, t0 + 0.6);
        tl.to(brilho, { opacity: 1, duration: 0.14 }, t0 + 0.46);
        tl.to(brilho, { opacity: 0.18, duration: 0.4 }, t0 + 0.6);
        tl.to(chaveIn, { rotation: '+=120', duration: 0.5, ease: 'power2.inOut', transformOrigin: '50% 50%' }, t0 + 0.46);
        // slug leaves the hexagon
        tl.fromTo(k.tokIn, { opacity: 0, x: sai.x, y: sai.y, scale: 0.35, transformOrigin: '50% 50%' }, { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }, t0 + 0.5);
        tl.to(k.ph, { opacity: 0, duration: 0.2 }, t0 + 0.9);
        // persistence
        if (n === 0) tl.call(() => passo(3), null, t0 + 0.5);
        const primeiro = !vistos.has(k.ln.v);
        vistos.add(k.ln.v);
        if (primeiro && linhaDb < 3) {
          const r = linhasDb[linhaDb++];
          tl.to(r, { opacity: 1, scaleX: 1, duration: 0.35, ease: 'power2.out' }, t0 + 0.55);
        } else {
          tl.to(linhasDb[0], { scaleY: 2.2, duration: 0.14, yoyo: true, repeat: 1, transformOrigin: '0% 50%' }, t0 + 0.55);
        }
        tl.fromTo(ligacao, { strokeDashoffset: 0 }, { strokeDashoffset: -16, duration: 0.5, ease: 'none' }, t0 + 0.46);
      });
      const T2 = T1 + 0.2 + (ents.length - 1) * 0.85 + 1.15;
      // the two equal slugs are tied together
      tl.to(arco, { opacity: 1, duration: 0.01 }, T2);
      const len = arco.getTotalLength();
      arco.style.strokeDasharray = len;
      tl.fromTo(arco, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, T2);
      tl.to(arcoRot, { opacity: 1, duration: 0.4 }, T2 + 0.5);

      // 4. the report is done (Output) and the numbers count up
      const T3 = T2 + 0.8;
      tl.call(() => passo(4), null, T3);
      tl.to(fd.corpo, { attr: { stroke: 'rgba(129, 140, 248, 0.85)' }, duration: 0.4 }, T3);
      tl.to(selo, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(2.4)' }, T3 + 0.1);
      tl.to(brilho, { opacity: 0, duration: 0.5 }, T3);
      tl.to(refs.numeros, { opacity: 1, duration: 0.5 }, T3);
      contar(tl, nums[0], F.headline.speedup, T3, 1.2, (v) => site.fmt(v));
      contar(tl, nums[1], Math.round(F.headline.f1 * 10), T3 + 0.1, 1.2, (v) => site.fmt(v / 10, 1));
      contar(tl, nums[2], Math.round(F.headline.recall * 10), T3 + 0.2, 1.2, (v) => site.fmt(v / 10, 1));
      return tl;
    },
  };
  ligar(figura, site, cfg);
}
