// Listas de perguntas do banco: desafio da medalha, revisão, meus erros, por tema e placas.
import { db, put } from '../nucleo/store.js'
import { responde, paraHoje, erradas } from '../nucleo/revisao.js'
import { conta, PONTOS } from '../nucleo/progresso.js'
import { prepara, corpo, retorno, mistura } from '../nucleo/pergunta.js'
import { medalha } from '../nucleo/icones.js'
import { boneco } from '../nucleo/elenco.js'
import { aula } from '../nucleo/aula.js'
import { som } from '../nucleo/som.js'
import { confetti } from '../nucleo/fx.js'
import { CONFIG } from '../../app.config.mjs'
import { QUESTOES, questao, licao, daLicao } from '../conteudo/index.js'
export const PRATA = 8, N = 10
const existe = id => questao.has(id)
/** Quem comenta a resposta: o responsável pelo módulo da pergunta. */
const quem = e => licao.get(e.p.licao)?.curso.guia || CONFIG.guia
export function lista(U) {
  const { V, A, COR, go, draw, btnIc, esc, toast } = U
  let L = null // { modo, tit, Q: [exercícios], i, ok, run, id }
  /** Abre uma lista. `ids` são perguntas do banco, ou `soltas` perguntas montadas na hora (não entram na revisão). */
  U.abreLista = (modo, tit, ids, id, soltas) => { L = { modo, tit, id, Q: (soltas || ids.map(x => questao.get(x))).map(prepara), i: 0, ok: 0, run: 0, pts: 0 }; L.n = L.Q.length; if (!L.Q.length) return toast('Nada para treinar aqui agora.'); U.top().s === 'lista' || U.top().s === 'licao' ? U.troca('lista') : go('lista') }
  COR.lista = () => L.modo === 'desafio' ? licao.get(L.id).curso.cor : L.modo === 'tema' ? CONFIG.temas.find(t => t.id === L.id).cor : L.modo === 'erros' ? '#FF7A5C' : '#62D292'
  V.lista = () => {
    if (L.fim) return fim()
    const e = L.Q[L.i], pct = (L.i + (e.res != null ? 1 : 0)) / L.Q.length * 100, naoSei = e.res == null && e.p.t === 'digitar'
    return `<div class="bar">${btnIc('back', 'x', 'Sair')}${U.pista(pct)}</div><article class="face"><p class="tag">${esc(L.tit)}, ${e.volta ? 'de novo' : `${L.i + 1} de ${L.n}`}</p>${corpo(e)}${retorno(e, quem(e))}</article><footer class="foot">${e.res != null ? `${!e.res && licao.has(e.p.licao) ? `<button class="ghost" data-a="lisAula">Rever a aula</button>` : ''}<button class="cta wide" data-a="lisSegue">Continuar</button>` : naoSei ? '<button class="cta wide" data-a="exDigita">Conferir</button>' : ''}</footer>`
  }
  U.exercicios('lista', {
    atual: () => L && !L.fim ? L.Q[L.i] : null,
    fim: e => { const p = e.res ? PONTOS.certa : PONTOS.errada; L.run = e.res ? L.run + 1 : 0; e.run = L.run; if (e.res && !e.volta) L.ok++; L.pts += p; som(e.res ? 'certo' : 'errado', L.run); if (e.p.id && !e.volta && existe(e.p.id)) responde(e.p.id, e.res); conta({ n: 1, ok: e.res ? 1 : 0, xp: p }) },
  })
  A.lisSegue = () => {
    const ant = L.Q[L.i]; if (!ant.res && (L.modo === 'revisao' || L.modo === 'erros')) L.Q.push({ ...prepara(ant.p), volta: true })
    if (++L.i < L.Q.length) return draw(true)
    L.fim = true; const n = L.n
    if (L.modo === 'desafio') {
      const p = db.prog.get(L.id) || {}, m = L.ok === n ? 2 : L.ok >= PRATA ? 1 : 0; L.nova = m > (p.medalha || 0) ? m : 0
      put('prog', { ...p, id: L.id, melhor: Math.max(p.melhor || 0, L.ok / n), medalha: Math.max(p.medalha || 0, m), at: Date.now() })
      if (L.nova) { conta({ xp: PONTOS.medalha }); L.pts += PONTOS.medalha }
    }
    som(L.nova ? 'medalha' : L.ok >= n * .7 ? 'fim' : 'refazer', L.nova === 2 ? 1 : 0); if (L.nova || L.ok === n) confetti(!!L.nova); U.replan(); draw(true)
  }
  function fim() {
    const n = L.n, m = db.prog.get(L.id)?.medalha || 0, dz = L.modo === 'desafio', bem = L.ok >= n * .7
    return `<div class="end"><div class="podio"><span class="quemb grande entra">${boneco(dz ? licao.get(L.id).curso.guia : CONFIG.guia, { h: L.nova || bem ? 'feliz' : 'pensa' })}</span>${dz && L.nova ? medalha(L.nova, 'big') : ''}</div><h1>${L.nova ? `Medalha de ${L.nova > 1 ? 'ouro' : 'prata'}!` : `${L.ok} de ${n}`}</h1>
    <p>${L.nova === 2 ? 'Todas certas.' : dz && L.ok < PRATA ? `Com ${PRATA} certas a medalha é sua. O que você errou volta amanhã.` : dz && m < 2 ? `${L.nova ? `Foram ${L.ok} de ${n}. ` : ''}Com as ${n} certas ela vira ouro.` : L.ok < n ? 'O que você errou volta amanhã, no caderno de erros.' : 'Todas certas.'} <b>+${L.pts} pontos</b></p>${U.subiu(L.pts)}
    <button class="cta" data-a="back">Continuar</button>${dz && m < 2 ? `<button class="ghost left" data-a="desafio" data-v="${L.id}">Tentar de novo</button>` : ''}</div>`
  }
  U.saidas.lista = () => false // sair no meio de uma lista não perde nada: cada resposta já foi guardada
  Object.assign(A, {
    lisAula: () => { const l = licao.get(L.Q[L.i].p.licao); U.sheet(`<div class="aula">${l.passos.filter(p => p.t === 'aula').map(p => `<h1>${esc(p.titulo)}</h1>${aula(p.txt)}`).join('')}</div><button class="cta wide" data-a="closeSheet">Voltar à pergunta</button>`) },
    desafio: id => { const l = licao.get(id); if (!U.livre(l.curso, l.n)) return go('premium'); U.abreLista('desafio', 'Desafio', sorteia(daLicao(id), N), id) },
    revisar: () => U.abreLista('revisao', 'Seus erros', paraHoje(existe).slice(0, 20)),
    erros: () => U.abreLista('erros', 'Adiantando', erradas(existe).slice(0, 20)),
    tema: t => U.abreLista('tema', CONFIG.temas.find(x => x.id === t).nome, sorteia(QUESTOES.filter(q => q.tema === t), N), t),
  })
  /** Dá preferência ao que a pessoa nunca viu ou errou; o resto completa. */
  function sorteia(P, n) { const peso = q => { const c = db.cards.get(q.id); return !c ? 0 : c.ult ? 2 : 1 }; return mistura(mistura(P).sort((a, b) => peso(a) - peso(b)).slice(0, n)).map(q => q.id) }
}
