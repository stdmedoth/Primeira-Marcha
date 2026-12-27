// A lição: um passo por vez. O que a pessoa errar volta no fim, até acertar.
import { db, put } from '../nucleo/store.js'
import { responde } from '../nucleo/revisao.js'
import { conta, PONTOS } from '../nucleo/progresso.js'
import { rich } from '../nucleo/render.js'
import { prepara, corpo, retorno, exercicio, acoes } from '../nucleo/pergunta.js'
import { figura } from '../conteudo/figuras.js'
import { licao as LIC, LICOES } from '../conteudo/index.js'
import { som } from '../nucleo/som.js'
import { confetti, calm } from '../nucleo/fx.js'
import { boneco } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
export function licao(U) {
  const { V, A, COR, go, draw, btnIc, esc, ic, sheet, closeSheet } = U
  U.som = som; acoes(U)
  let S = null // { l, fila: [passos], i, feitos, certas, run, fim }
  COR.licao = () => S.l.curso.cor
  A.licao = id => { const l = LIC.get(id); if (!U.livre(l.curso, l.n)) return U.go('premium'); S = { l, fila: l.passos.map(p => exercicio(p) ? prepara(p) : { p }), i: 0, feitos: 0, total: l.passos.length, certas: 0, run: 0 }; U.top().s === 'licao' ? draw(true) : go('licao', { id }) }
  const guia = () => S.l.curso.guia || CONFIG.guia
  V.licao = () => {
    if (S.fim) { const prox = LICOES[LICOES.findIndex(l => l.id === S.l.id) + 1]; const est = S.certas === S.exs ? 3 : S.certas >= S.exs * .6 ? 2 : 1, err = S.exs - S.certas; return `<div class="end"><div class="estrelas" role="img" aria-label="${est} de 3 estrelas">${[1, 2, 3].map(i => `<i class="${i <= est ? 'sim' : ''}" style="--i:${i}">${ic('estrela', i === 2 ? 58 : 44)}</i>`).join('')}</div><span class="quemb grande entra">${boneco(guia(), { h: 'feliz' })}</span><h1>Lição concluída</h1><p>${err ? `Você acertou ${S.certas} de ${S.exs} de primeira. ${err === 1 ? 'O erro volta' : `Os ${err} erros voltam`} amanhã, no caderno.` : 'Você acertou tudo de primeira.'}</p><p class="ganho">+<b data-count="${S.pts}">${S.pts}</b> pontos</p>${U.subiu(S.pts)}
      <button class="cta" data-a="desafio" data-v="${S.l.id}">Ganhar a medalha</button>${prox && U.livre(prox.curso, prox.n) ? `<button class="ghost left" data-a="licao" data-v="${prox.id}">Próxima: ${esc(prox.titulo)}</button>` : ''}<button class="ghost left" data-a="back">Voltar</button></div>` }
    const e = S.fila[S.i], p = e.p, barra = `<div class="bar">${btnIc('back', 'x', 'Sair da lição')}${U.pista(S.feitos / S.total * 100)}</div>`
    if (p.t === 'texto') return `${barra}<article class="face read"><div class="balao">${p.fig ? `<div class="figura">${figura(p.fig, !calm())}</div>` : ''}<h1>${esc(p.titulo)}</h1><div class="body">${rich(p.txt)}</div></div><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(guia(), { h: S.i && S.i % 3 === 0 ? 'feliz' : 'ok' })}</button></article><footer class="foot"><button class="cta wide" data-a="licSegue">Continuar</button></footer>`
    return `${barra}<article class="face">${corpo(e)}${retorno(e, guia())}</article><footer class="foot">${e.res != null ? '<button class="cta wide" data-a="licSegue">Continuar</button>' : p.t === 'digitar' ? '<button class="cta wide" data-a="exDigita">Conferir</button>' : ''}</footer>`
  }
  U.exercicios('licao', {
    atual: () => S && !S.fim ? S.fila[S.i] : null,
    fim: e => { S.run = e.res ? S.run + 1 : 0; e.run = S.run; if (!e.volta && (!e.res || db.cards.has(e.p.id))) responde(e.p.id, e.res); som(e.res ? 'certo' : 'errado', S.run); if (!e.volta) { S.exs = (S.exs || 0) + 1; if (e.res) S.certas++ } conta({ n: 1, ok: e.res ? 1 : 0, xp: e.res ? PONTOS.certa : PONTOS.errada }); S.pts = (S.pts || 0) + (e.res ? PONTOS.certa : PONTOS.errada) },
  })
  A.licSegue = () => {
    const e = S.fila[S.i]; if (e.res === false) S.fila.push({ ...prepara(e.p), volta: true }); else S.feitos++
    if (++S.i >= S.fila.length) { const antes = db.prog.get(S.l.id); S.fim = true; if (!antes?.feita) S.pts = (S.pts || 0) + PONTOS.licao; put('prog', { medalha: 0, melhor: 0, ...antes, id: S.l.id, feita: antes?.feita || Date.now(), at: Date.now() }); conta({ li: 1, xp: antes?.feita ? 0 : PONTOS.licao }); som('fim'); confetti(); U.replan() }
    draw(true)
  }
  U.saidas = { licao: () => S && !S.fim && S.i > 0 }
  U.segura = v => { if (!U.saidas[v.s]?.(v)) return false; sheet(`<h2>Sair agora?</h2><p>${v.s === 'simulado' || v.s === 'sim' ? 'O simulado fica guardado, e o relógio continua correndo.' : 'O que você respondeu já contou, mas será preciso recomeçar do início.'}</p><button class="cta wide" data-a="closeSheet">Continuar aqui</button><button class="ghost" data-a="sairSim">Sair</button>`); return true }
  A.sairSim = () => { closeSheet(); U.back() }
}
