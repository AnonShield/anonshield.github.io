/* Facts of "AnonShield: Scalable On-Premise Pseudonymization for CSIRT Network Vulnerability Data"
   (SBRC 2026, Salao de Ferramentas, DOI 10.5753/sbrc_estendido.2026.23154). Values copied from the paper's tables and text;
   "src" says where. Nothing here is computed for the page. */
window.FATOS = {
  paper: {
    slug: 'anonshield',
    title: 'AnonShield: Scalable On-Premise Pseudonymization for CSIRT Network Vulnerability Data',
    venue: 'SBRC 2026 (Tools Lounge)',
    doi: '10.5753/sbrc_estendido.2026.23154',
    url: 'https://doi.org/10.5753/sbrc_estendido.2026.23154',
    code: 'https://github.com/AnonShield/anonshield',
    page: 'https://anonshield.github.io/',
    bibtex: String.raw`@inproceedings{kapelinski2026anonshield,
  author    = {Cristhian Kapelinski and Douglas Lautert and Beatriz Roland Machado and Diego Kreutz and Isadora Garcia Ferrão},
  title     = {{AnonShield: Scalable On-Premise Pseudonymization for CSIRT Network Vulnerability Data}},
  booktitle = {Anais Estendidos do XLIV Simpósio Brasileiro de Redes de Computadores e Sistemas Distribuídos (SBRC)},
  year      = {2026},
  pages     = {1--12},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  issn      = {2177-9384},
  doi       = {10.5753/sbrc_estendido.2026.23154},
  url       = {https://sol.sbc.org.br/index.php/sbrc_estendido/article/view/42580},
  note      = {Best Artifact Award (Melhor Artefato), SBRC 2026 Artifact Evaluation}
}`
  },
  authors: [
    { name: 'Cristhian Kapelinski', orcid: '0009-0005-5750-022X', site: 'https://kapelinski.dev' },
    { name: 'Douglas Lautert' },
    { name: 'Beatriz Machado', orcid: '0009-0002-2750-0323' },
    { name: 'Diego Kreutz', orcid: '0000-0003-0830-0238', site: 'https://diegokreutz.github.io/' },
    { name: 'Isadora Garcia Ferrão' }
  ],
  headline: {                       // src: abstract
    speedup: 738, f1: 94.2, recall: 96.4, records: 70951, mb: 550
  },
  example: {                        // src: Section 2, stage 3 (HMAC-SHA256 pseudonymisation)
    entity: '100.111.20.23', slug: '[IP ADDRESS 48624b5cdc]'
  },
  d2: {                             // src: Table 6 (D2, 70,951 records), Section 4.1
    json: {
      mb: 550.54,
      v2: { s: 334472, kbs: 1.69 },                 // estimated, "~334,472 s", about 92.9 hours (Section 6)
      presidio: { s: 985.7, sd: 73.7, kbs: 575 },
      standalone: { s: 453.1, sd: 35.9, kbs: 1250 },
      speedup: 738
    },
    csv: {
      mb: 419.72,
      v2: { s: 437335, kbs: 0.98 },                 // estimated lower bound
      presidio: { s: 2520.7, sd: 68.0, kbs: 171 },
      standalone: { s: 588.5, sd: 30.7, kbs: 732 },
      presidioCfg: { s: 13.42, sd: 0.13, kbs: 32034 },
      standaloneCfg: { s: 12.55, sd: 0.74, kbs: 34341 },
      speedup: 743, configGain: 46.9
    }
  },
  d3: {                             // src: Table 7 (D3 synthetic, CSV 247.45 MB), Section 4.1
    csv: {
      v2: { s: 257835, kbs: 0.98 },                 // estimated lower bound
      gpu: { s: 73.0, sd: 1.6, kbs: 3473 },
      cpu: { s: 481.5, sd: 8.9, kbs: 526 },
      speedGpu: 3532, speedCpu: 535
    }
  },
  accuracy: {                       // src: Table 8, 67-record validation set, 13 entity types
    sample: 67, types: 13, specialists: 3,
    rows: [
      { k: 'v1', tp: 108, fp: 225, fn: 466, prec: 32.4, rec: 18.8, f1: 23.8 },
      { k: 'v2', tp: 283, fp: 67, fn: 412, prec: 80.9, rec: 40.7, f1: 54.2 },
      { k: 'presidio', tp: 733, fp: 286, fn: 27, prec: 71.9, rec: 96.4, f1: 82.4 },
      { k: 'filtered', tp: 733, fp: 63, fn: 27, prec: 92.1, rec: 96.4, f1: 94.2 },   // hybrid has the same row
      { k: 'standalone', tp: 730, fp: 66, fn: 30, prec: 91.7, rec: 96.1, f1: 93.8 }
    ]
  },
  related: [
    { title: 'RAGtrap: Source Revocation and Indexed Provenance Lookup for Poisoned RAG Corpora', venue: 'SBSeg 2026, WTICG',
      paper: 'https://ragtrap.github.io/assets/paper/ragtrap.pdf', page: 'https://ragtrap.github.io/', code: 'https://github.com/CristhianKapelinski/sbseg2026-ragtrap' },
    { title: 'ZeroLINC: Training-Free Local Classification of Security Incident Reports', venue: 'SBSeg 2026, Tools Track',
      paper: 'https://zerolinc-br.github.io/assets/paper/zerolinc.pdf', page: 'https://zerolinc-br.github.io/', code: 'https://github.com/CristhianKapelinski/zerolinc' },
    { title: 'Decomposing Memorization Reduction in Privacy-Preserving Fine-Tuning of SLMs for CSIRTs', venue: 'BRACIS 2026, LNCS',
      paper: 'https://doi.org/10.1007/978-3-032-39898-7_43', page: 'https://csirt-slm-memorization.github.io/', code: 'https://github.com/CristhianKapelinski/csirt-slm-memorization' },
    { title: 'Not All 4-bit Quantizers Are Equal: Deployment-Time Mitigation of PII Leakage in Fine-Tuned Small Language Models', venue: 'SBSeg 2026',
      paper: 'https://quantizer-pii-mitigation.github.io/assets/paper/quantizers.pdf', page: 'https://quantizer-pii-mitigation.github.io/', code: 'https://github.com/CristhianKapelinski/quantizer-pii-mitigation' }
  ]
};
