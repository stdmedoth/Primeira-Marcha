// Plano gratuito e Premium. O servidor diz se a cobrança está ligada; o preço e o pagamento são da Play Store.
// Sem servidor, ou com a cobrança desligada, tudo é livre.
import { N, cfg, setCfg } from '../nucleo/store.js'
import { som } from '../nucleo/som.js'
import { confetti } from '../nucleo/fx.js'
import { boneco } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
const DIA = 864e5
export function premium(U) {
  const { V, A, COR, btnIc, go, draw, top, toast, sheet, pl, esc } = U
  const Z = () => cfg.plano || {}, C = () => Z().config
  const cobra = () => { try { return U.cloudOn() && !!C()?.cobrar } catch { return false } }
  /** Sem internet, o Premium vale até vencer; sem falar com o servidor, no máximo 30 dias. */
  U.premium = () => { const z = Z(); return !cobra() || U.signed() && z.tipo && z.tipo !== 'gratuito' && Date.now() < Math.min(z.ate ?? Infinity, (z.em || 0) + 30 * DIA) }
  /** Limite do plano gratuito, ou infinito para quem é Premium. As chaves estão em CONFIG.premium. */
  U.limite = k => U.premium() ? Infinity : CONFIG.premium[k]
  let indo = 0
  U.planoSync = async () => {
    if (!U.cloudOn() || indo) return; indo = 1
    try { const era = U.premium(), z = U.signed() ? await U.cloudCall('POST', 'rpc/meu_plano', {}) : { config: await U.cloudCall('POST', 'rpc/config_publica', {}) }; if (z) setCfg({ plano: { ...z, em: Date.now() } }, true); if (era !== U.premium()) draw(); confere() } catch (e) { console.warn(e) }
    indo = 0
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - (Z().em || 0) > 18e5) U.planoSync() })

  // ---------- Play Store: o app abre a compra; o servidor confere com o Google e só então libera ----------
  const L = { planos: null, busy: 0, modo: '', visto: 0 }, naTela = () => { if (top().s === 'premium') draw() }
  const FALHA = { outra_conta: ['Assinatura de outra conta', 'Esta assinatura já está ligada a outra conta deste app. Entre naquela conta para usar.'], pendente: ['Pagamento pendente', 'A Play Store ainda espera o pagamento. Quando ele cair, o Premium entra sozinho.'], suspensa: ['Pagamento recusado', 'A Play Store não conseguiu cobrar. Atualize a forma de pagamento por lá.'], nada: ['Nenhuma assinatura', 'Não achei assinatura ativa nesta conta do Google.'] }
  async function confirma(tokens, modo) {
    if (L.busy) return; L.busy = 1; if (modo) naTela()
    try {
      const r = await U.cloudCall('POST', 'fn/assinatura', { acao: 'conferir', tokens }); L.busy = 0; if (!r?.ok) throw new Error(r?.motivo || 'erro')
      indo = 0; await U.planoSync(); draw()
      if (modo) r.resultado === 'ativa' ? (som('medalha', 1), confetti(true), sheet('<h2>Você é Premium</h2><p>Tudo aberto. Bom estudo!</p><button class="cta wide" data-a="closeSheet">Começar</button>')) : sheet(`<h2>${(FALHA[r.resultado] || FALHA.nada)[0]}</h2><p>${(FALHA[r.resultado] || FALHA.nada)[1]}</p><button class="cta wide" data-a="closeSheet">Entendi</button>`)
    } catch (e) { L.busy = 0; console.warn(e); if (modo) { naTela(); modo === 'compra' ? sheet('<h2>Falta só confirmar</h2><p>Sua compra foi feita, mas não consegui confirmar agora. Tento de novo sozinho quando você abrir o app. Se não der certo em 3 dias, o Google devolve o dinheiro.</p><button class="cta wide" data-a="lojaRestaura">Tentar de novo</button><button class="ghost" data-a="closeSheet">Fechar</button>') : toast('Não consegui conferir agora. Tente mais tarde.', true) } }
  }
  /** De tempos em tempos: renovação, cancelamento, reembolso e compra que não foi confirmada. */
  const confere = () => { if (!U.signed() || !N.lojaCompras || Date.now() - L.visto < 216e5 || !cobra() && !Z().compra) return; L.visto = Date.now(); L.modo = ''; N.lojaCompras() }
  window.__loja = (q, d) => {
    if (q === 'planos') { L.planos = d.lista || []; naTela() }
    else if (q === 'compra') { const P = d.lista.filter(x => x.paga).map(x => x.token); P.length ? confirma(P, 'compra') : sheet(`<h2>${FALHA.pendente[0]}</h2><p>${FALHA.pendente[1]}</p><button class="cta wide" data-a="closeSheet">Entendi</button>`) }
    else if (q === 'compras') { const m = L.modo, P = (d.lista || []).filter(x => x.paga && (m || !x.dono || x.dono === Z().dono)); L.modo = ''; if (d.erro != null && m) return toast('Não consegui falar com a Play Store.', true); if (m || P.some(x => !x.vista) || P.length && !U.premium() || Z().compra) confirma(P.map(x => x.token), m) }
    else if (q === 'erro' && d.codigo !== 1) { if (d.codigo === 7) { L.modo = 'restaura'; return N.lojaCompras() } toast('A compra não foi concluída. Nada foi cobrado.', true) }
  }
  const NOME = { mensal: ['Mensal', 'por mês'], anual: ['Anual', 'por ano'] }
  COR.premium = () => '#FFC445'
  V.premium = () => {
    const eh = cobra() && U.premium(), P = CONFIG.premium, teste = !eh && C()?.dias_teste && !Z().teste_usado
    return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><header class="hero comquem tinta"><div><h1>${eh ? 'Você é Premium' : 'Premium'}</h1><p>${eh && Z().ate ? `Vale até ${new Date(Z().ate).toLocaleDateString('pt-BR')}.` : 'Todas as lições e simulados sem limite.'}</p></div><span class="quemb">${boneco(CONFIG.guia, { h: 'feliz', n: 7 })}</span></header>
    <section class="paper">${eh ? (Z().tipo === 'assinatura' ? '<button class="soft" data-a="lojaGerir">Gerenciar na Play Store</button>' : '') : `<table class="cmp"><tr><th></th><th>Grátis</th><th>Premium</th></tr><tr><td>Unidades de cada curso</td><td>${P.unidadesGratis}</td><td>Todas</td></tr><tr><td>Simulados por dia</td><td>${P.simuladosPorDia}</td><td>Sem limite</td></tr><tr><td>Catálogo de placas, revisão e treino por tema</td><td>Sim</td><td>Sim</td></tr></table>
    ${teste ? `<button class="cta wide" data-a="premTeste">Testar grátis por ${pl(C().dias_teste, 'dia', 'dias')}</button><p class="tip">Sem cartão e sem cobrança no fim.</p>` : ''}
    ${L.busy ? '<p>Conferindo a compra…</p>' : (L.planos || []).map(p => `<button class="${teste ? 'soft' : 'cta wide'}" data-a="lojaCompra" data-v="${esc(p.plano)}">${esc((NOME[p.plano] || [p.plano])[0])}: ${esc(p.preco)} ${esc((NOME[p.plano] || ['', ''])[1])}</button>`).join('') || (L.planos ? '<p class="tip">Os preços aparecem no app instalado pela Play Store.</p>' : '<p class="tip">Buscando os preços…</p>')}
    <p class="tip">Renova sozinho. Você cancela quando quiser, na Play Store.</p><button class="mini" data-a="lojaRestaura">Já assinei</button>`}</section>`
  }
  U.linhaPremium = () => !cobra() ? '' : `<button class="block linhaB" data-a="premium"><span><b>${U.premium() ? 'Você é Premium' : 'Conhecer o Premium'}</b></span></button>`
  const logado = () => U.signed() || (A.entrarConta(), toast('Entre na sua conta antes, para a assinatura ficar guardada nela.'), false)
  Object.assign(A, {
    premium: () => { if (!cobra()) return toast('Está tudo liberado por enquanto.'); go('premium'); N.lojaPlanos ? N.lojaPlanos() : (L.planos = [], draw()) },
    premTeste: async () => { if (!logado()) return; const r = await U.cloudCall('POST', 'rpc/comecar_teste', {}); if (r === 'ok') { indo = 0; await U.planoSync(); draw(true); toast('Teste liberado. Aproveite!') } else toast('O teste já foi usado nesta conta.', true) },
    lojaCompra: p => { if (logado()) N.lojaComprar(p, Z().dono || '') }, lojaRestaura: () => { if (!logado()) return; U.closeSheet(); L.modo = 'restaura'; N.lojaCompras ? N.lojaCompras() : toast('Abra pelo app instalado da Play Store.') }, lojaGerir: () => N.lojaGerir?.(),
  })
}
