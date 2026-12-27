// Dias de estudo, sequência, pontos, metas e a chance de passar na prova.
import { db, cfg, put, setCfg, uid } from './store.js'
import { inicioDoDia, somaDias } from './revisao.js'
import { CONFIG } from '../../app.config.mjs'

export const PONTOS = { certa: 5, errada: 1, licao: 50, medalha: 100, simulado: 100 }
export const dia = (t = Date.now()) => new Date(inicioDoDia(t)).toLocaleDateString('sv')
const mais = (d, n) => new Date(somaDias(+new Date(d + 'T12:00'), n)).toLocaleDateString('sv')

// Uma linha por dia e por aparelho: juntar dois celulares nunca apaga nem conta em dobro.
const meu = () => { if (!cfg.dev) setCfg({ dev: uid() }); const id = dia() + ':' + cfg.dev; return { id, d: dia(), n: 0, ok: 0, li: 0, xp: 0, ...db.dias.get(id) } }
export function conta(o) { const r = meu(); for (const k in o) r[k] = (r[k] || 0) + o[k]; r.at = Date.now(); put('dias', r); return r }
export function doDia(d = dia()) { const o = { n: 0, ok: 0, li: 0, xp: 0 }; for (const r of db.dias.values()) if (r.d === d) for (const k in o) o[k] += r[k] || 0; return o }
export const xpTotal = () => { let s = 0; for (const r of db.dias.values()) s += r.xp || 0; return s }
export const ultimosDias = n => Array.from({ length: n }, (_, i) => { const d = mais(dia(), i - n + 1); return { d, ...doDia(d) } })

/** Dias seguidos. A cada 7 dias a pessoa ganha um dia de folga guardado (até 2), usado sozinho quando ela falta. */
export function sequencia() {
  const A = new Set([...db.dias.values()].filter(r => r.n).map(r => r.d)), hoje = dia(); let now = 0, best = 0, folga = 0
  if (A.size) for (let d = [...A].sort()[0]; d <= hoje; d = mais(d, 1)) {
    if (A.has(d)) { now++; if (now % 7 === 0) folga = Math.min(2, folga + 1); best = Math.max(best, now) }
    else if (d < hoje) { if (now && folga) folga--; else now = 0 }
  }
  return { now, best, folga, hoje: A.has(hoje) }
}

/** Acertos por tema, pela última resposta de cada pergunta. */
export function porTema(perguntas) {
  const T = Object.fromEntries(CONFIG.temas.map(t => [t.id, { ok: 0, vistas: 0, total: 0 }]))
  for (const p of perguntas) { const t = T[p.tema]; t.total++; const c = db.cards.get(p.id); if (c) { t.vistas++; t.ok += c.ult } }
  return T
}
/** Quantas perguntas a pessoa precisa ter respondido para a estimativa aparecer. */
export const MINIMO = 40
/**
 * Chance estimada de passar, de 0 a 1, ou null se ainda há pouca resposta.
 * Cada tema vale o que a prova cobra dele. Tema pouco visto pesa como chute (25%), para não prometer demais.
 */
export function chance(perguntas) {
  const T = porTema(perguntas), P = CONFIG.prova; if (Object.values(T).reduce((s, t) => s + t.vistas, 0) < Math.min(MINIMO, perguntas.length * .8)) return null
  let D = [1] // D[k]: probabilidade de ter k acertos até aqui
  for (const [tema, q] of Object.entries(divide(P.questoes))) { const t = T[tema], p = (t.ok + 1) / (t.vistas + 4), cob = Math.min(1, t.vistas / Math.max(1, Math.min(20, t.total))), r = p * cob + .25 * (1 - cob); for (let i = 0; i < q; i++) { const E = Array(D.length + 1).fill(0); D.forEach((x, k) => { E[k] += x * (1 - r); E[k + 1] += x * r }); D = E } }
  return D.slice(P.minimo).reduce((a, b) => a + b, 0)
}
/** Reparte n questões entre os temas, conforme o peso de cada um em app.config.mjs. A soma dá sempre n. */
export function divide(n) {
  const T = CONFIG.temas, S = T.reduce((s, t) => s + t.peso, 0), O = T.map(t => ({ id: t.id, x: n * t.peso / S })), R = Object.fromEntries(O.map(o => [o.id, Math.floor(o.x)]))
  let falta = n - Object.values(R).reduce((a, b) => a + b, 0); for (const o of O.sort((a, b) => b.x % 1 - a.x % 1)) if (falta-- > 0) R[o.id]++
  return R
}

/** Níveis: só um jeito divertido de ver os pontos. Não abrem nem fecham nada. */
const NIVEIS = [[0, 'Pedestre'], [250, 'Ciclista'], [800, 'Aprendiz'], [1800, 'Motociclista'], [3500, 'Motorista'], [6000, 'Estradeiro'], [9500, 'Caminhoneiro'], [14000, 'Piloto'], [20000, 'Mestre do volante']]
export function nivel(xp = xpTotal()) { let i = NIVEIS.length - 1; while (xp < NIVEIS[i][0]) i--; const [de, nome] = NIVEIS[i], prox = NIVEIS[i + 1]; return { n: i + 1, nome, falta: prox ? prox[0] - xp : 0, prox: prox?.[1], pct: prox ? (xp - de) / (prox[0] - de) * 100 : 100 } }
