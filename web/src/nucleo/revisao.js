// Repetição espaçada dos erros, com o algoritmo FSRS.
// Errou em qualquer lugar (lição, desafio, treino ou simulado), a pergunta entra no caderno e volta amanhã.
// A cada acerto no dia marcado, ela volta mais tarde. Com ACERTOS acertos em dias diferentes, está dominada e sai da fila.
// Errou de novo, recomeça. Quem acertou de primeira não entra na fila: o tempo vai para o que a pessoa não sabe.
import { fsrs, createEmptyCard, Rating } from 'ts-fsrs'
import { db, cfg, put } from './store.js'

export const ACERTOS = 3
const CORTE = 4 * 36e5 // o dia de estudo vira às 4h da manhã
export const inicioDoDia = (t = Date.now()) => { const d = new Date(t - CORTE); d.setHours(4, 0, 0, 0); return +d }
export const somaDias = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return +d }

const vivo = f => ({ ...f, due: new Date(f.due), last_review: f.last_review ? new Date(f.last_review) : undefined })
export const vence = c => +new Date(c.fsrs.due)
/** Acertos seguidos desde o último erro. Cartões antigos não têm `seg`: vale a última resposta. */
export const seguidos = c => c.seg ?? (c.ult ? 1 : 0)
const errou = c => c.errado > 0
export const dominada = c => errou(c) && seguidos(c) >= ACERTOS
const naFila = c => errou(c) && !dominada(c)

/** Registra a resposta de uma pergunta e marca quando ela volta. */
export function responde(id, ok, agora = Date.now()) {
  const c = db.cards.get(id), antes = c?.fsrs ? vivo(c.fsrs) : createEmptyCard(new Date(agora)), hoje = inicioDoDia(agora), venceu = !c?.fsrs || vence(c) < somaDias(hoje, 1)
  // Acerto adiantado não conta para dominar nem empurra a data: só vale lembrar depois de um tempo.
  if (ok && c && naFila(c) && !venceu) return put('cards', { ...c, certo: c.certo + 1, ult: 1, at: agora })
  const r = fsrs({ request_retention: cfg.retention, enable_fuzz: true, enable_short_term: false }).next(antes, new Date(agora), ok ? Rating.Good : Rating.Again), f = JSON.parse(JSON.stringify(r.card))
  let due = ok ? +new Date(f.due) : somaDias(hoje, 1) + 36e5 // errou: amanhã, sempre
  const prova = cfg.prova ? inicioDoDia(+new Date(cfg.prova + 'T12:00')) : 0, vespera = somaDias(prova, -1) + 36e5
  if (prova && due > vespera && vespera > somaDias(hoje, 1)) due = vespera // tudo volta pelo menos uma vez antes da prova
  f.due = new Date(due).toISOString()
  put('cards', { id, fsrs: f, certo: (c?.certo || 0) + (ok ? 1 : 0), errado: (c?.errado || 0) + (ok ? 0 : 1), ult: ok ? 1 : 0, seg: ok ? (c ? seguidos(c) : 0) + 1 : 0, rev: c && errou(c) && venceu ? hoje : c?.rev || 0, at: agora })
}
/** O caderno: todos os erros que ainda não foram dominados, os que vencem antes primeiro. `existe` tira o que saiu do conteúdo. */
export const caderno = existe => [...db.cards.values()].filter(c => existe(c.id) && c.fsrs && naFila(c)).sort((a, b) => vence(a) - vence(b))
export const dominadas = existe => [...db.cards.values()].filter(c => existe(c.id) && dominada(c))
/** Dias até a pergunta voltar: 0 é hoje. */
export const emDias = c => Math.max(0, Math.round((inicioDoDia(vence(c)) - inicioDoDia()) / 864e5))
export const paraHoje = existe => caderno(existe).filter(c => emDias(c) === 0).map(c => c.id)
/** Quantos erros já foram revistos hoje. */
export const revistosHoje = () => { const h = inicioDoDia(); let n = 0; for (const c of db.cards.values()) if (c.rev === h) n++; return n }
export const erradas = existe => caderno(existe).map(c => c.id)
