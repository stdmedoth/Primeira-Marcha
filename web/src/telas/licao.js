// A lição: aula, perguntas sobre ela, a próxima aula, e no fim um resumo com perguntas sem consulta.
// O que a pessoa errar volta no fim, até acertar. De qualquer erro dá para reler a aula.
import { db, put } from '../nucleo/store.js'
import { responde } from '../nucleo/revisao.js'
import { conta, PONTOS } from '../nucleo/progresso.js'
import { rich } from '../nucleo/render.js'
import { prepara, corpo, retorno, exercicio, acoes, mistura } from '../nucleo/pergunta.js'
import { figura } from '../conteudo/figuras.js'
import { licao as LIC, LICOES, daLicao } from '../conteudo/index.js'
import { aula, resumo } from '../nucleo/aula.js'
import { som } from '../nucleo/som.js'
import { confetti, calm } from '../nucleo/fx.js'
import { boneco } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
const FINAIS = 4 // perguntas do banco, sem consulta, depois do resumo
export function licao(U) {
  const { V, A, COR, go, draw, btnIc, esc, ic, sheet, closeSheet } = U
  U.som = som; acoes(U)
  let S = null // { l, fila: [passos], i, feitos, certas, run, fim }
  COR.licao = () => S.l.curso.cor
  /** Monta a fila: cada exercício guarda de que aula veio, para poder voltar a ela. */
  function fila(l) {
    let a = null, n = 0; const F = l.passos.map(p => { if (p.t === 'aula') { a = p; return { p, n: ++n } } return exercicio(p) ? { ...prepara(p), aula: a } : { p } })
    if (n) F.push(...mistura(daLicao(l.id)).sort((x, y) => db.cards.has(x.id) - db.cards.has(y.id)).slice(0, FINAIS).map(q => ({ ...prepara(q), final: true })))
    return F
  }
  A.licao = id => { const l = LIC.get(id); if (!U.livre(l.curso, l.n)) return U.go('premium'); const F = fila(l), p = db.prog.get(id), i = !p?.feita && F[p?.parte]?.p.t === 'aula' ? p.parte : 0; S = { l, fila: F, i, feitos: i, total: F.length, aulas: F.filter(x => x.n).length, certas: 0, run: 0 }; if (i) U.toast('Você continua de onde parou.'); U.top().s === 'licao' ? draw(true) : go('licao', { id }) }
  const guia = () => S.l.curso.guia || CONFIG.guia
  V.licao = () => {
    if (S.fim) { const prox = LICOES[LICOES.findIndex(l => l.id === S.l.id) + 1]; const est = S.certas === S.exs ? 3 : S.certas >= S.exs * .6 ? 2 : 1, err = S.exs - S.certas; return `<div class="end"><div class="estrelas" role="img" aria-label="${est} de 3 estrelas">${[1, 2, 3].map(i => `<i class="${i <= est ? 'sim' : ''}" style="--i:${i}">${ic('estrela', i === 2 ? 58 : 44)}</i>`).join('')}</div><span class="quemb grande entra">${boneco(guia(), { h: 'feliz' })}</span><h1>Lição concluída</h1><p>${err ? `Você acertou ${S.certas} de ${S.exs} de primeira. ${err === 1 ? 'O erro volta' : `Os ${err} erros voltam`} amanhã, no caderno.` : 'Você acertou tudo de primeira.'}${S.certas < S.exs * .7 ? ' Vale reler a teoria antes de seguir.' : ''}</p><p class="ganho">+<b data-count="${S.pts}">${S.pts}</b> pontos</p>${U.subiu(S.pts)}
      <button class="cta" data-a="desafio" data-v="${S.l.id}">Ganhar a medalha</button>${prox && U.livre(prox.curso, prox.n) ? `<button class="ghost left" data-a="licao" data-v="${prox.id}">Próxima: ${esc(prox.titulo)}</button>` : ''}<button class="ghost left" data-a="teoria" data-v="${S.l.id}">Reler a teoria</button><button class="ghost left" data-a="back">Voltar</button></div>` }
    const e = S.fila[S.i], p = e.p, barra = `<div class="bar">${btnIc('back', 'x', 'Sair da lição')}${U.pista(S.feitos / S.total * 100)}</div>`
    const quem = h => `<span class="busto" aria-hidden="true">${boneco(guia(), { h, cab: true })}</span>`
    if (p.t === 'aula') return `${barra}<article class="face aula"><header>${quem('ok')}<small>Aula ${e.n} de ${S.aulas}</small></header><h1>${esc(p.titulo)}</h1>${aula(p.txt)}</article><footer class="foot"><button class="cta wide" data-a="licLe">Continuar lendo</button></footer>`
    if (p.t === 'resumo') return `${barra}<article class="face aula"><header>${quem('feliz')}<small>Para guardar</small></header><h1>O que levar desta lição</h1>${resumo(p)}<p class="tip">Agora, ${FINAIS} perguntas sem consulta, para ver o que ficou.</p></article><footer class="foot"><button class="cta wide" data-a="licSegue">Estou pronto</button></footer>`
    if (p.t === 'texto') return `${barra}<article class="face read"><div class="balao">${p.fig ? `<div class="figura">${figura(p.fig, !calm())}</div>` : ''}<h1>${esc(p.titulo)}</h1><div class="body">${rich(p.txt)}</div></div><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(guia(), { h: S.i && S.i % 3 === 0 ? 'feliz' : 'ok' })}</button></article><footer class="foot"><button class="cta wide" data-a="licSegue">Continuar</button></footer>`
    return `${barra}<article class="face">${e.final ? '<p class="tag">Sem consulta</p>' : ''}${corpo(e)}${retorno(e, guia())}</article><footer class="foot">${e.res != null ? `${e.res === false && S.aulas ? '<button class="ghost" data-a="licAula">Rever a aula</button>' : ''}<button class="cta wide" data-a="licSegue">Continuar</button>` : p.t === 'digitar' ? '<button class="cta wide" data-a="exDigita">Conferir</button>' : ''}</footer>`
  }
  U.exercicios('licao', {
    atual: () => S && !S.fim ? S.fila[S.i] : null,
    fim: e => { S.run = e.res ? S.run + 1 : 0; e.run = S.run; if (!e.volta && (!e.res || db.cards.has(e.p.id))) responde(e.p.id, e.res); som(e.res ? 'certo' : 'errado', S.run); if (!e.volta) { S.exs = (S.exs || 0) + 1; if (e.res) S.certas++ } conta({ n: 1, ok: e.res ? 1 : 0, xp: e.res ? PONTOS.certa : PONTOS.errada }); S.pts = (S.pts || 0) + (e.res ? PONTOS.certa : PONTOS.errada) },
  })
  A.licSegue = () => {
    const e = S.fila[S.i]; if (e.res === false) S.fila.push({ ...prepara(e.p), aula: e.aula, volta: true }); else S.feitos++
    if (S.fila[S.i + 1]?.p.t === 'aula' && !db.prog.get(S.l.id)?.feita) put('prog', { medalha: 0, melhor: 0, ...db.prog.get(S.l.id), id: S.l.id, parte: S.i + 1, at: Date.now() })
    if (++S.i >= S.fila.length) { const antes = db.prog.get(S.l.id); S.fim = true; if (!antes?.feita) S.pts = (S.pts || 0) + PONTOS.licao; put('prog', { medalha: 0, melhor: 0, ...antes, id: S.l.id, feita: antes?.feita || Date.now(), at: Date.now() }); conta({ li: 1, xp: antes?.feita ? 0 : PONTOS.licao }); som('fim'); confetti(); U.replan() }
    draw(true)
  }
  // A aula pode ser maior que a tela: o botão desce a leitura e, no fim, abre as perguntas.
  const fimDaPagina = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 48
  const rotulo = () => { const b = document.querySelector('[data-a=licLe]'); if (b && fimDaPagina()) b.textContent = 'Entendi, vamos praticar' }
  addEventListener('scroll', rotulo, { passive: true }); U.after.licao = () => requestAnimationFrame(rotulo)
  A.licLe = () => { if (/praticar/.test(document.querySelector('[data-a=licLe]').textContent) || fimDaPagina()) return A.licSegue(); scrollBy({ top: innerHeight * .7, behavior: calm() ? 'auto' : 'smooth' }) }
  const todas = l => l.passos.filter(p => p.t === 'aula').map(p => `<h1>${esc(p.titulo)}</h1>${aula(p.txt)}`).join('')
  A.licAula = () => { const e = S.fila[S.i]; sheet(`<div class="aula">${e.aula ? `<h1>${esc(e.aula.titulo)}</h1>${aula(e.aula.txt)}` : todas(S.l)}</div><button class="cta wide" data-a="closeSheet">Voltar à pergunta</button>`) }
  // A teoria inteira de uma lição, para consultar quando quiser.
  COR.teoria = v => LIC.get(v.id).curso.cor
  V.teoria = v => { const l = LIC.get(v.id), r = l.passos.find(p => p.t === 'resumo'); return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><article class="face aula"><header><span class="busto" aria-hidden="true">${boneco(l.curso.guia, { h: 'ok', cab: true })}</span><small>Teoria: ${esc(l.titulo)}</small></header>${todas(l)}${r ? `<h1>Para guardar</h1>${resumo(r)}` : ''}</article><footer class="foot"><button class="cta wide" data-a="licao" data-v="${l.id}">Fazer a lição</button></footer>` }
  A.teoria = id => { const l = LIC.get(id); if (!U.livre(l.curso, l.n)) return go('premium'); closeSheet(); go('teoria', { id }) }
  U.saidas = { licao: () => S && !S.fim && S.i > 0 }
  U.segura = v => { if (!U.saidas[v.s]?.(v)) return false; sheet(`<h2>Sair agora?</h2><p>${v.s === 'simulado' || v.s === 'sim' ? 'O simulado fica guardado, e o relógio continua correndo.' : 'O que você respondeu já contou, e você volta para a última aula que abriu.'}</p><button class="cta wide" data-a="closeSheet">Continuar aqui</button><button class="ghost" data-a="sairSim">Sair</button>`); return true }
  A.sairSim = () => { closeSheet(); U.back() }
}
