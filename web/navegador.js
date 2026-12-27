// Faz o papel do Android quando o app roda no navegador: nos testes e na versão do site (site/app).
(() => {
  const mem = {}; let loja = null; try { loja = window.localStorage; loja.getItem('x') } catch { loja = null }
  const ler = t => mem[t] ??= (() => { try { return JSON.parse(loja?.getItem('app:' + t) || '{}') } catch { return {} } })(), grava = t => { try { loja?.setItem('app:' + t, JSON.stringify(mem[t])) } catch { /* cheio ou bloqueado */ } }
  window.Native ??= {
    loadAll: t => '[' + Object.values(ler(t)).join(',') + ']', putMany: (t, p) => { const o = ler(t); for (const [k, v] of JSON.parse(p)) o[k] = v; grava(t) }, del: (t, p) => { const o = ler(t); for (const k of JSON.parse(p)) delete o[k]; grava(t) },
    mediaGet: () => '', cloudOn: () => false, account: () => '', google: () => false, pagina: () => location.protocol === 'https:' ? new URL('../', location.href.split('#')[0]).href : '', contato: () => '', versao: () => 'Navegador', bars() {}, logout() {}, site: u => window.open(u, '_blank', 'noopener'),
    save: (n, t) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.download = n; a.click(); setTimeout(() => window.__saved?.(true), 300) },
  }
  Object.assign(window.Native, window.__falso) // os testes põem aqui um servidor de mentira
})()
