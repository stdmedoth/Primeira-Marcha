// Conta e sincronização. O aparelho é sempre a fonte: tudo funciona sem internet, e a nuvem guarda uma cópia.
// Sem NUVEM_URL configurada, nada disto aparece no app.
import { N, db, cfg, put, del, setCfg, watch, SHARED, KINDS } from './store.js'
import { esc } from './render.js'

const espera = new Map(); let seq = 0
window.__cloud = (id, status, corpo) => { const f = espera.get(id); espera.delete(id); f?.(status, corpo) }
const call = (m, caminho, corpo) => new Promise((ok, no) => { const id = 'c' + ++seq; espera.set(id, (st, b) => st >= 200 && st < 300 ? ok(b ? JSON.parse(b) : null) : no(new Error(st === 0 ? 'Sem conexão. Tento de novo depois.' : st === 401 ? 'Sua sessão expirou. Entre de novo.' : `O servidor respondeu com erro ${st}.`))); N.cloud(id, m, caminho, corpo ? JSON.stringify(corpo) : '') })

/** Junta duas versões do mesmo registro. Progresso nunca se perde: fica o melhor dos dois. */
const junta = {
  prog: (a, b) => ({ ...a, feita: Math.min(a.feita || Infinity, b.feita || Infinity) === Infinity ? 0 : Math.min(a.feita || Infinity, b.feita || Infinity), melhor: Math.max(a.melhor || 0, b.melhor || 0), medalha: Math.max(a.medalha || 0, b.medalha || 0), at: Math.max(a.at || 0, b.at || 0) }),
  cards: (a, b) => (a.at || 0) >= (b.at || 0) ? a : b,
  dias: (a, b) => (a.n || 0) >= (b.n || 0) ? a : b,
}

export function cloud(U) {
  const { A, draw, top, toast, fail, sheet, closeSheet } = U
  const on = () => { try { return !!N.cloudOn?.() } catch { return false } }
  let quem = null, busy = false, timer = 0
  const sujo = new Map() // "tipo|id" -> { k, id, t, del }
  const le = () => { try { quem = on() ? JSON.parse(N.account() || 'null') : null } catch { quem = null } }
  const grava = L => N.putMany('mudou', JSON.stringify(L.map(d => [`${d.k}|${d.id}`, JSON.stringify(d)])))
  U.signed = () => !!quem; U.cloudOn = on; U.cloudCall = call
  le(); if (on()) for (const d of JSON.parse(N.loadAll('mudou') || '[]')) sujo.set(`${d.k}|${d.id}`, d)

  const marca = (k, ids, gone, t = Date.now()) => { if (!ids.length) return; const L = ids.map(id => ({ k, id, t, ...(gone ? { del: 1 } : {}) })); L.forEach(d => sujo.set(`${d.k}|${d.id}`, d)); grava(L) }
  watch.fn = (k, ids, gone) => { if (!quem || !cfg.account) return; marca(k, ids, gone); clearTimeout(timer); timer = setTimeout(() => sync(true), 60000) }
  const pacote = d => { const o = d.k === 'cfg' ? Object.fromEntries(SHARED.filter(k => cfg[k] != null).map(k => [k, cfg[k]])) : db[d.k].get(d.id); return { tipo: d.k, id: d.id, quando: d.t, apagado: !!d.del || !o, dados: d.del || !o ? null : JSON.stringify(o) } }

  async function busca() {
    const desde = cfg.syncAt || ''; let ult = desde
    for (let at = 0; ; at += 1000) {
      const R = await call('GET', `itens?select=tipo,id,dados,quando,apagado,mudou${desde ? '&mudou=gte.' + encodeURIComponent(desde) : ''}&order=mudou,tipo,id&limit=1000&offset=${at}`), poe = {}, tira = {}
      for (const r of R) {
        if (r.mudou > ult) ult = r.mudou
        const chave = `${r.tipo}|${r.id}`, meu = sujo.get(chave)
        if (r.tipo === 'cfg') { if (!meu || meu.t < r.quando) { if (r.dados) setCfg(JSON.parse(r.dados), true); sujo.delete(chave) } continue }
        if (!KINDS.includes(r.tipo)) continue // veio de uma versão mais nova do app
        const aqui = db[r.tipo].get(r.id)
        if (r.apagado) { if (aqui && !(meu && meu.t >= r.quando)) (tira[r.tipo] ??= []).push(r.id); continue }
        const la = JSON.parse(r.dados)
        if (aqui && junta[r.tipo]) (poe[r.tipo] ??= []).push(junta[r.tipo](aqui, la)); else if (!meu || meu.t < r.quando) (poe[r.tipo] ??= []).push(la)
      }
      for (const k in poe) put(k, poe[k], true); for (const k in tira) del(k, tira[k], true)
      if (R.length < 1000) break
    }
    // Uma folga curta cobre gravações que terminaram fora de ordem no servidor.
    if (ult) setCfg({ syncAt: new Date(+new Date(ult) - 5000).toISOString() }, true)
  }
  async function manda() {
    for (;;) {
      const L = [...sujo.values()].slice(0, 300); if (!L.length) return
      await call('POST', 'itens?on_conflict=dono,tipo,id', L.map(pacote))
      const foi = L.filter(d => sujo.get(`${d.k}|${d.id}`) === d).map(d => `${d.k}|${d.id}`); foi.forEach(k => sujo.delete(k)); N.del('mudou', JSON.stringify(foi))
    }
  }
  async function sync(quieto) {
    if (busy || !quem || !cfg.account) return
    busy = true; clearTimeout(timer)
    try { await busca(); await manda(); setCfg({ syncedAt: Date.now() }, true); if (!quieto) toast('Tudo sincronizado') } catch (e) { quieto ? console.warn(e) : fail(e); if (sujo.size) timer = setTimeout(() => sync(true), 120000) }
    busy = false; if (['hoje', 'ajustes'].includes(top().s)) draw()
  }
  /** Primeira entrada neste aparelho: o que está aqui se junta ao que já está na conta. */
  async function liga() { setCfg({ account: quem.id, syncAt: '' }, true); for (const k of KINDS) marca(k, [...db[k].keys()]); marca('cfg', ['s'], false, 1); await sync(true); toast(`Conta conectada: ${quem.email || ''}`) }
  window.__login = (ok, msg) => {
    if (!ok) return toast(msg || 'Não consegui entrar.', true)
    le(); if (!quem) return; U.entrou?.()
    if (cfg.account && cfg.account !== quem.id) return sheet(`<h2>Este aparelho tem dados de outra conta</h2><p>Para entrar com ${esc(quem.email || 'esta conta')}, o progresso que está aqui sai do aparelho. O que já foi sincronizado continua guardado na outra conta.</p><button class="danger solid" data-a="contaTroca">Trocar de conta</button><button class="ghost" data-a="contaSai">Cancelar</button>`)
    liga()
  }
  U.account = () => !on() ? '' : !quem ? '<section class="block"><h2>Conta</h2><p>Entre para guardar seu progresso e continuar em outro celular.</p><button class="cta wide" data-a="entrarConta">Entrar ou criar conta</button></section>'
    : `${U.linhaPremium()}<section class="block"><h2>Conta</h2><p>${esc(quem.email || '')}</p><p class="tip">${busy ? 'Sincronizando…' : sujo.size ? 'Há mudanças esperando para subir.' : cfg.syncedAt ? 'Sincronizado em ' + new Date(cfg.syncedAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) : ''}</p><div class="row two"><button class="soft" data-a="contaSync">Sincronizar</button><button class="soft" data-a="contaSai">Sair</button></div><button class="mini" data-a="contaExcluir">Excluir minha conta</button></section>`
  const zera = () => { N.del('mudou', JSON.stringify([...sujo.keys()])); sujo.clear(); setCfg({ account: null, syncAt: '', plano: null }, true) }
  Object.assign(A, {
    contaSync: () => sync(), contaSai: () => { N.logout(); quem = null; setCfg({ plano: null }, true); closeSheet(); draw(); toast('Você saiu. Seu progresso continua neste aparelho.') },
    contaTroca: () => { closeSheet(); for (const k of KINDS) del(k, [...db[k].keys()], true); zera(); liga() },
    contaExcluir: () => sheet(`<h2>Excluir sua conta?</h2><p>Tudo o que está na nuvem é apagado para sempre. O que está neste aparelho continua aqui.</p>${cfg.plano?.compra?.renova ? '<p><b>Sua assinatura não acaba junto.</b> Cancele antes na Play Store, senão a cobrança continua.</p><button class="soft" data-a="lojaGerir">Abrir a Play Store</button>' : ''}<button class="danger solid" data-a="contaExcluirSim">Excluir conta</button><button class="ghost" data-a="closeSheet">Cancelar</button>`),
    contaExcluirSim: async () => { closeSheet(); await call('POST', 'rpc/apagar_conta', {}); N.logout(); quem = null; zera(); draw(); toast('Conta excluída') },
  })
  document.addEventListener('visibilitychange', () => { if (document.hidden ? sujo.size : Date.now() - (cfg.syncedAt || 0) > 60000) sync(true) })
  addEventListener('online', () => sync(true))
  if (quem && cfg.account === quem.id) setTimeout(() => sync(true), 1500)
}
