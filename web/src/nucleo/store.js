// Dados do app em memória, espelhados no SQLite do Android pela ponte `Native`.
// REGRA: nunca mude o formato de algo já gravado sem tratar o formato antigo. Quem já usa o app perderia o progresso.
export const N = window.Native

/**
 * Tipos de registro. Todo registro tem `id`.
 * prog    lição feita: { id: idDaLicao, feita, melhor (0 a 1), medalha (0, 1 prata, 2 ouro), at }
 * cards   revisão de uma pergunta: { id: idDaPergunta, fsrs, certo, errado, ult (1 ou 0), at,
 *         seg (acertos seguidos desde o último erro), rev (dia da última revisão) }. O id é de uma pergunta do banco ou de um passo de lição
 * provas  simulado terminado: { id, at, ok, n, ms, passou, temas: { tema: [certas, total] }, erros: [ids] }
 * dias    um dia de estudo neste aparelho: ver progresso.js
 * etapas  passo da jornada marcado: { id, at }
 */
export const KINDS = ['prog', 'cards', 'provas', 'dias', 'etapas']
export const db = Object.fromEntries(KINDS.map(k => [k, new Map()]))
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

export const defaults = { id: 's', theme: 'auto', som: 'on', vibra: true, anim: 'on', meta: 20, retention: 0.9 }
export let cfg = { ...defaults }
/** Ajustes que acompanham a pessoa em outro aparelho. O resto é só deste celular. */
export const SHARED = ['theme', 'som', 'vibra', 'anim', 'meta', 'nome', 'prova', 'dobro', 'pronto', 'lembrete']

/** Um registro estragado não pode impedir o app de abrir: ele fica de fora, e o resto entra. */
const le = k => { try { return JSON.parse(N.loadAll(k)) } catch (e) { console.warn('registro estragado em ' + k, e); return [] } }
export function load() {
  for (const k of KINDS) { db[k].clear(); for (const o of le(k)) if (o?.id) db[k].set(o.id, o) }
  cfg = { ...defaults, ...(le('cfg')[0] || {}) }
}

/** A sincronização se registra em `fn`; o aviso de falta de espaço, em `falhou`. */
export const watch = { fn: null, falhou: null }
const grava = (kind, pares) => { try { N.putMany(kind, JSON.stringify(pares)) } catch (e) { console.warn(e); watch.falhou?.() } }
export function put(kind, objs, quieto) {
  objs = [].concat(objs); if (!objs.length) return
  for (const o of objs) db[kind].set(o.id, o)
  grava(kind, objs.map(o => [o.id, JSON.stringify(o)]))
  if (!quieto) watch.fn?.(kind, objs.map(o => o.id), false)
}
export function del(kind, ids, quieto) {
  ids = [].concat(ids); if (!ids.length) return
  for (const id of ids) db[kind].delete(id)
  N.del(kind, JSON.stringify(ids))
  if (!quieto) watch.fn?.(kind, ids, true)
}
export function setCfg(patch, quieto) {
  Object.assign(cfg, patch); grava('cfg', [['s', JSON.stringify(cfg)]])
  if (!quieto && Object.keys(patch).some(k => SHARED.includes(k))) watch.fn?.('cfg', ['s'], false)
}

export const exportAll = app => JSON.stringify({ app, v: 1, cfg: Object.fromEntries(SHARED.map(k => [k, cfg[k]])), ...Object.fromEntries(KINDS.map(k => [k, [...db[k].values()]])) })
export function importAll(o, app) {
  if (o?.app !== app) throw new Error('Este arquivo não é um backup deste app.')
  for (const k of KINDS) put(k, (o[k] || []).filter(x => x?.id))
  setCfg(Object.fromEntries(SHARED.filter(k => o.cfg?.[k] != null).map(k => [k, o.cfg[k]])))
}
