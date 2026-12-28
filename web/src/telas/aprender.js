// Lista de cursos, página de cada curso e a jornada fora do app.
import { db, put, del } from '../nucleo/store.js'
import { medalha } from '../nucleo/icones.js'
import { boneco, QUEM } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
import { CURSOS, licao } from '../conteudo/index.js'
import { emblema, simbolo, carrinho, arvore } from '../conteudo/simbolos.js'
export function aprender(U) {
  const { V, A, COR, go, back, draw, pl, esc, ic, btnIc, sheet } = U
  const licoes = c => c.unidades.flatMap(u => u.licoes), feitas = c => licoes(c).filter(l => db.prog.get(l.id)?.feita).length
  /** Unidade liberada? As primeiras são grátis; o resto depende do Premium. */
  U.livre = (c, n) => n < U.limite('unidadesGratis')
  const barra = (a, b) => `<span class="prog"><i style="width:${a / b * 100}%"></i></span>`
  V.aprender = () => `<header class="hero sm"><h1>Aprender</h1><p class="sub">Seis módulos, cada um com um responsável.</p></header><div class="cards">${CURSOS.map((c, i) => { const a = feitas(c), b = licoes(c).length; return `<button class="curso" style="--c:${c.cor};--i:${i}" data-a="curso" data-v="${c.id}">${emblema(c.id)}<span class="ct"><b>${esc(c.titulo)}</b><span>com ${esc(QUEM[c.guia][0])}</span>${barra(a, b)}<small>${a === b ? 'Completo' : `${a} de ${pl(b, 'lição', 'lições')}`}</small></span><span class="cq" aria-hidden="true">${boneco(c.guia, { h: a === b ? 'feliz' : 'ok' })}</span></button>` }).join('')}</div>`
  COR.curso = v => CURSOS.find(c => c.id === v.id).cor
  V.curso = v => { const c = CURSOS.find(x => x.id === v.id), a = feitas(c), b = licoes(c).length; return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><header class="hero comquem mod"><div><h1>${esc(c.titulo)}</h1><p class="dito">${esc(a === b ? 'Módulo completo. Que orgulho!' : c.fala)}</p><small>${esc(QUEM[c.guia][0])}, ${esc(QUEM[c.guia][1].toLowerCase())}</small></div><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(c.guia, { h: a === b ? 'feliz' : 'ok' })}</button></header>${corpo(c)}` }
  // A trilha é uma rua: cada lição é uma placa na beira, e o carro fica na próxima.
  const LARG = 320, PASSO = 122, X = i => i % 2 ? 214 : 106
  function corpo(c) {
    const prox = licoes(c).find(l => !db.prog.get(l.id)?.feita); let k = 0
    return `<section class="paper estrada" style="--c:${c.cor}">${c.unidades.map((u, n) => {
      const ok = U.livre(c, n), H = u.licoes.length * PASSO + 26, ini = k; let y = -26, x = 160, d = `M160 ${y}`
      u.licoes.forEach((_, i) => { const nx = X(ini + i), ny = i * PASSO + 62, m = (y + ny) / 2; d += `C${x} ${m} ${nx} ${m} ${nx} ${ny}`; x = nx; y = ny }); d += `C${x} ${(y + H + 26) / 2} 160 ${(y + H + 26) / 2} 160 ${H + 26}`
      const nos = u.licoes.map((l, i) => {
        const j = k++, dir = j % 2, p = db.prog.get(l.id), agora = l === prox, px = X(j), py = i * PASSO + 62
        return `<div class="marco ${dir ? 'dir' : ''}" style="top:${py}px;--x:${px}px;--i:${Math.min(j, 8)}">${agora ? `<span class="meucarro">${carrinho()}</span>` : `<span class="planta">${arvore(j + n)}</span>`}<button class="node pino ${p?.feita ? 'ok' : ''} ${agora ? 'now' : ''}" data-a="${ok ? 'licao' : 'premium'}" data-v="${l.id}" aria-label="${esc(l.titulo)}${p?.feita ? ', feita' : ''}"><span class="simb">${simbolo(l.id)}</span>${ok ? p?.feita ? `<u>${ic('ok', 16)}</u>` : '' : `<u>${ic('cadeado', 15)}</u>`}</button><div class="rot">${agora ? '<em>Você está aqui</em>' : ''}<b>${esc(l.titulo)}</b><button class="mbtn" data-a="${ok ? 'medVer' : 'premium'}" data-v="${l.id}">${medalha(p?.medalha || 0)}<small>${!ok ? 'Premium' : p?.medalha === 2 ? 'Ouro' : p?.medalha ? 'Prata' : `${l.min} min`}</small></button></div></div>`
      }).join('')
      return `<div class="unidade"><small>Etapa ${n + 1}</small><h2>${esc(u.titulo)}</h2><p>${esc(u.sub)}</p></div><div class="trecho" style="height:${H}px;width:${LARG}px"><svg viewBox="0 0 ${LARG} ${H}" width="${LARG}" height="${H}" aria-hidden="true"><path class="r1" d="${d}"/><path class="r2" d="${d}"/><path class="r3" d="${d}"/></svg>${nos}</div>`
    }).join('')}<div class="chegada">${emblema(c.id)}<b>${feitas(c) === licoes(c).length ? 'Módulo completo!' : 'Chegada'}</b></div></section>`
  }
  V.jornada = () => { const J = CONFIG.jornada; return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><header class="hero sm"><h1>${esc(J.titulo)}</h1><p class="sub">${esc(J.sub)}</p></header><section class="paper trail">${J.etapas.map(e => `<button class="node ${db.etapas.has(e.id) ? 'ok' : ''}" data-a="etapa" data-v="${e.id}" aria-pressed="${db.etapas.has(e.id)}"><i>${db.etapas.has(e.id) ? ic('ok', 20) : ''}</i><span><b>${esc(e.titulo)}</b><small>${esc(e.txt)}</small></span></button>`).join('')}<p class="tip">${esc(J.aviso)}</p></section>` }
  Object.assign(A, {
    curso: id => go('curso', { id }), jornada: () => go('jornada'),
    etapa: id => { db.etapas.has(id) ? del('etapas', id) : put('etapas', { id, at: Date.now() }); draw() },
    medVer: id => { const l = licao.get(id), p = db.prog.get(id), n = p?.medalha || 0; sheet(`<div class="ganhou">${medalha(n, 'big')}<h2>${esc(l.titulo)}</h2><p>${n === 2 ? 'Você tem o ouro desta lição.' : n ? 'Você tem a prata. Acerte as 10 e ela vira ouro.' : `O desafio tem 10 perguntas só desta lição. Com 8 certas, prata. Com 10, ouro.${p?.feita ? '' : ' Faça a lição antes, para chegar preparado.'}`}</p></div><button class="cta wide" data-a="${p?.feita ? 'desafio' : 'licao'}" data-v="${id}">${p?.feita ? 'Fazer o desafio' : 'Fazer a lição'}</button><button class="ghost" data-a="teoria" data-v="${id}">Ler a teoria</button><button class="ghost" data-a="closeSheet">Fechar</button>`) },
  })
  U.after.curso = v => { if (!v.visto) { v.visto = true; const n = document.querySelector('.pino.now'); if (n && n.getBoundingClientRect().top > innerHeight * .75) n.scrollIntoView({ block: 'center' }) } }
  void back; void draw; void CONFIG
}
