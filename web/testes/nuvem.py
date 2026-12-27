"""Conta, sincronização entre dois celulares, limites do gratuito e compra, com um servidor de mentira.
python3 testes/nuvem.py"""
import sys
from base import abre
SERVIDOR = r"""
(() => {
  const S = () => JSON.parse(localStorage.getItem('srv') || '{"itens":{},"cobrar":false,"tipo":"gratuito"}'), poe = s => localStorage.setItem('srv', JSON.stringify(s)); let rel = 0
  const agora = () => new Date(Date.now() + rel++).toISOString()
  window.__srv = f => { const s = S(); f(s); poe(s) }
  window.__falso = {
    cloudOn: () => true, account: () => localStorage.getItem('quem') || '', logout: () => localStorage.removeItem('quem'), google: () => false, conferirGoogle() {},
    entrarEmail: (e) => { localStorage.setItem('quem', JSON.stringify({ id: 'u1', email: e, name: '' })); setTimeout(() => __login(true, ''), 50) },
    lojaPlanos: () => setTimeout(() => __loja('planos', { lista: [{ plano: 'mensal', preco: 'R$ 9,90', micros: 99e5, periodo: 'P1M' }] }), 30), lojaCompras: () => setTimeout(() => __loja('compras', { lista: [] }), 30),
    lojaComprar: () => setTimeout(() => __loja('compra', { lista: [{ token: 'tok-de-mentira', paga: true }] }), 30),
    cloud: (id, m, p, c) => setTimeout(() => {
      const s = S(), b = c ? JSON.parse(c) : null, cfg = { cobrar: s.cobrar, dias_teste: 0 }; let r = null
      if (p === 'rpc/config_publica') r = cfg; else if (p === 'rpc/meu_plano') r = { config: cfg, tipo: s.tipo, ate: Date.now() + 864e5, dono: 'd' }
      else if (p === 'fn/assinatura') { s.tipo = 'assinatura'; poe(s); r = { ok: true, resultado: 'ativa' } } else if (p === 'rpc/apagar_conta') { s.itens = {}; poe(s) }
      else if (m === 'POST') { for (const x of b) s.itens[x.tipo + '|' + x.id] = { ...x, mudou: agora() }; poe(s) }
      else { const d = /mudou=gte\.([^&]+)/.exec(p); r = Object.values(s.itens).filter(x => !d || x.mudou >= decodeURIComponent(d[1])).sort((a, b) => a.mudou < b.mudou ? -1 : 1).slice(+/offset=(\d+)/.exec(p)[1]) }
      __cloud(id, 200, r == null ? '' : JSON.stringify(r))
    }, 20),
  }
})()"""

def teste(g, foto):
    entra = lambda: (g.click('[data-a=ajustes]'), g.click('[data-a=entrarConta]'), g.fill('[data-k=email]', 'a@a.com'), g.fill('[data-k=senha]', 'senha1234'), foto('entrar'), g.click('[data-a=cVai]'), g.wait_for_timeout(900))
    n = lambda k: g.evaluate(f"Object.keys(JSON.parse(localStorage.getItem('app:{k}') || '{{}}')).length")
    pula = lambda: (g.click('[data-a=obVai]'), g.click('[data-a=obPula]'))
    pula(); g.click('nav [data-v=acervo]'); g.click('nav [data-v=simulado]'); g.locator('[data-a=tema]').first.click()
    for _ in range(10): g.locator('[data-a=exResp]').first.click(); g.click('[data-a=lisSegue]')
    g.click('.end [data-a=back]'); g.click('nav [data-v=hoje]'); entra(); foto('conta-ligada'); assert n('cards') == 10
    # Segundo celular: começa vazio, responde outro tema, entra na mesma conta e recebe tudo.
    g.evaluate("for (const k of Object.keys(localStorage)) if (k.startsWith('app:') || k === 'quem') localStorage.removeItem(k)"); g.reload(); g.wait_for_selector('.ob'); pula()
    g.click('nav [data-v=simulado]'); g.locator('[data-a=tema]').nth(2).click()
    for _ in range(10): g.locator('[data-a=exResp]').first.click(); g.click('[data-a=lisSegue]')
    g.click('.end [data-a=back]'); g.click('nav [data-v=hoje]'); entra(); assert n('cards') == 20, f"o segundo celular devia ter 20 perguntas, tem {n('cards')}"
    sobe = g.evaluate("Object.values(JSON.parse(localStorage.getItem('srv')).itens).filter(x => x.tipo === 'cards').length"); assert sobe == 20, f'o servidor devia ter 20, tem {sobe}'
    dias = n('dias'); assert dias == 2, f'cada celular tem a sua linha do dia: {dias}'
    # Cobrança ligada: as unidades de cima fecham.
    g.evaluate('__srv(s => { s.cobrar = true })'); g.reload(); g.wait_for_selector('nav'); g.wait_for_timeout(600); g.click('nav [data-v=aprender]'); g.locator('.curso').first.click(); foto('gratuito'); assert g.locator('.node[data-a=premium]').count() > 0, 'nada fechou com a cobrança ligada'
    g.locator('.node[data-a=premium]').first.click(); g.wait_for_timeout(200); foto('premium'); g.click('[data-a=lojaCompra]'); g.wait_for_timeout(700); foto('comprou'); g.click('.sheet .cta'); g.click('.bar [data-a=back]'); assert g.locator('.node[data-a=premium]').count() == 0, 'pagou e continuou fechado'; g.click('.bar [data-a=back]')
    g.click('nav [data-v=hoje]'); g.click('[data-a=ajustes]'); g.click('[data-a=contaExcluir]'); foto('excluir'); g.click('[data-a=contaExcluirSim]'); g.wait_for_timeout(400); assert g.evaluate("Object.keys(JSON.parse(localStorage.getItem('srv')).itens).length") == 0 and n('cards') == 20, 'excluir a conta apaga a nuvem e mantém o aparelho'
sys.exit(0 if abre(teste, prepara=SERVIDOR) else 1)
