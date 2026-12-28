// Os tipos de exercício. Cada um sabe se desenhar e dizer se a resposta está certa.
// Usado nas lições (telas/licao.js) e nas listas (telas/lista.js).
import { esc, rich, same } from './render.js'
import { figura } from '../conteudo/figuras.js'
import { boneco } from './elenco.js'
import { calm } from './fx.js'
import { TEORIA } from './aula.js'

export const mistura = L => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const fig = (f, mov) => f ? `<div class="figura">${figura(f, mov && !calm())}</div>` : '', ou = x => x.startsWith('fig:') ? figura(x.slice(4)) : esc(x)

/** Prepara um exercício: sorteia a ordem uma vez só, para ela não mudar quando a tela redesenha. */
export function prepara(p) {
  const e = { p, res: null, dada: null }
  if (p.certa !== undefined && p.erradas) e.ops = mistura([p.certa, ...p.erradas])
  if (p.t === 'toque') e.ops = mistura(p.figs)
  if (p.t === 'ordenar') { do e.ops = mistura(p.itens); while (p.itens.length > 1 && e.ops.every((x, i) => x === p.itens[i])); e.dada = [] }
  if (p.t === 'pares') { e.esq = mistura(p.pares.map(x => x[0])); e.dir = mistura(p.pares.map(x => x[1])); e.ok = []; e.sel = null; e.err = 0 }
  return e
}
export const exercicio = p => !TEORIA.has(p.t)
const cls = (e, x, certa) => e.res == null ? '' : x === certa ? 'ok' : x === e.dada ? 'no' : ''

/** O miolo do exercício: enunciado, figura e respostas. Depois de respondido, os botões ficam onde estavam. */
export function corpo(e) {
  const p = e.p, q = `<div class="q">${rich(p.q)}</div>${fig(p.fig, e.res != null)}`, off = e.res == null ? '' : 'disabled'
  if (p.t === 'vf') return q + `<div class="opts duas">${[true, false].map(x => `<button data-a="exResp" data-v="${x}" ${off} class="${cls(e, x, p.certa)}">${x ? 'Verdadeiro' : 'Falso'}</button>`).join('')}</div>`
  if (p.t === 'toque') return q + `<div class="figs">${e.ops.map((x, i) => `<button data-a="exResp" data-v="${i}" ${off} class="${cls(e, x, p.certa)}" aria-label="Figura ${i + 1}">${figura(x)}</button>`).join('')}</div>`
  if (p.t === 'digitar') return q + `<input id="exin" ${off} value="${esc(e.dada || '')}" inputmode="${p.certa.some(x => /[.,]/.test(x)) ? 'decimal' : p.certa.every(x => /^\d/.test(x)) ? 'numeric' : 'text'}" autocomplete="off" aria-label="Sua resposta" placeholder="Sua resposta">`
  if (p.t === 'ordenar') return q + `<ol class="ordem">${p.itens.map((_, i) => { const x = e.dada[i]; return `<li class="${e.res == null ? '' : x === p.itens[i] ? 'ok' : 'no'}">${x ? `<button data-a="exTira" data-v="${i}" ${off}>${esc(x)}</button>` : '<span></span>'}</li>` }).join('')}</ol><div class="banco">${e.ops.map((x, i) => `<button data-a="exPoe" data-v="${i}" ${off} ${e.dada.includes(x) ? 'class="foi" disabled' : ''}>${esc(x)}</button>`).join('')}</div>`
  if (p.t === 'pares') return q + `<div class="pares">${['esq', 'dir'].map(l => `<div>${e[l].map((x, i) => `<button data-a="exPar" data-v="${l}:${i}" class="${e.ok.includes(x) ? 'ok' : e.sel === l + ':' + i ? 'sel' : ''}" ${e.ok.includes(x) || off ? 'disabled' : ''}>${ou(x)}</button>`).join('')}</div>`).join('')}</div>`
  return q + `<div class="opts">${e.ops.map((x, i) => `<button data-a="exResp" data-v="${i}" ${off} class="${cls(e, x, p.certa)}">${esc(x)}</button>`).join('')}</div>`
}
const BOM = ['Isso!', 'Certinho!', 'Boa!', 'É isso aí!', 'Mandou bem!'], RUIM = ['Ainda não', 'Quase', 'Essa pegou']
/** O retorno depois da resposta: o responsável pelo módulo comenta. Diz sempre o porquê, acerte ou erre. */
export function retorno(e, quem) {
  if (e.res == null) return ''
  const p = e.p, certa = p.t === 'digitar' ? p.certa[0] : p.t === 'ordenar' ? p.itens.join(', ') : '', n = [...p.q].length
  const tit = e.res ? e.run >= 3 ? `${e.run} seguidas!` : BOM[n % BOM.length] : RUIM[n % RUIM.length]
  return `<div class="verdict ${e.res ? 'certo' : 'errado'}" role="status"><span class="busto" aria-hidden="true">${boneco(quem, { h: e.res ? 'feliz' : 'triste', cab: true })}</span><div><b>${tit}</b>${!e.res && certa ? `<p>Resposta: <strong>${esc(certa)}</strong></p>` : ''}<p>${rich(p.ex)}</p>${p.fonte ? `<small>${esc(p.fonte)}</small>` : ''}${e.res || e.volta ? '' : '<small class="volta">Vai para o caderno e volta amanhã.</small>'}</div></div>`
}

/**
 * Liga as ações dos exercícios. `atual()` devolve o exercício da tela (ou null); `fim(e)` roda quando ele termina.
 * As telas se inscrevem com U.exercicios.
 */
export function acoes(U) {
  const donos = {}; U.exercicios = (tela, o) => { donos[tela] = o }
  const D = () => donos[U.top().s], E = () => D()?.atual()
  const acaba = (e, ok) => { e.res = ok; if (e.p.t === 'pares') e.dir = e.esq.map(x => e.p.pares.find(q => q[0] === x)[1]); D().fim(e); U.draw(); setTimeout(() => document.querySelector('.verdict')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 60) }
  Object.assign(U.A, {
    exResp: v => { const e = E(); if (!e || e.res != null) return; e.dada = e.p.t === 'vf' ? v === 'true' : e.ops[+v]; acaba(e, e.dada === e.p.certa) },
    exDigita: () => { const e = E(); if (!e || e.res != null) return; const s = document.querySelector('#exin').value.trim(); if (!s) return U.toast('Escreva sua resposta.'); e.dada = s; acaba(e, e.p.certa.some(x => same(x, s))) },
    exPoe: v => { const e = E(); if (!e || e.res != null) return; const x = e.ops[+v]; if (e.dada.includes(x)) return; e.dada.push(x); U.som('passo'); e.dada.length === e.p.itens.length ? acaba(e, e.dada.every((y, i) => y === e.p.itens[i])) : U.draw() },
    exTira: v => { const e = E(); if (!e || e.res != null) return; e.dada.splice(+v, 1); U.draw() },
    exPar: v => {
      const e = E(); if (!e || e.res != null) return
      const [l, i] = v.split(':'); if (!e.sel || e.sel[0] === l[0]) { e.sel = v; return U.draw() }
      const [l2, i2] = e.sel.split(':'), a = e[l][+i], b = e[l2][+i2], [x, y] = l === 'esq' ? [a, b] : [b, a]; e.sel = null
      if (e.p.pares.some(q => q[0] === x && q[1] === y)) { e.ok.push(x, y); if (e.ok.length === e.p.pares.length * 2) return acaba(e, e.err < 2); U.som('passo') } else { e.err++; U.som('errado'); U.toast('Esses dois não combinam. Tente outro.') }
      U.draw()
    },
  })
  document.addEventListener('keydown', k => { if (k.key === 'Enter' && k.target.id === 'exin') U.A.exDigita() })
}
