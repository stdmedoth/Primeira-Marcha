// A teoria: transforma o texto da aula em tela. O formato está em docs/2-CONTEUDO.md.
//   ## Subtítulo     [[A-14|legenda]] [[A-15|legenda]]     > Por quê: destaque     e o resto é texto, lista ou tabela
import { esc, rich } from './render.js'
import { figura } from '../conteudo/figuras.js'
import { ic } from './icones.js'
import { calm } from './fx.js'
export const TEORIA = new Set(['texto', 'aula', 'resumo'])
const CAIXA = [[/^por quê/i, 'pq', 'lampada'], [/^exemplo/i, 'exe', 'volante'], [/^(cuidado|exceção)/i, 'cui', 'alerta'], [/^na prova/i, 'pro', 'alvo']]
export const FIG = /\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g
const soFigs = l => /^\s*\[\[/.test(l) && !l.replace(FIG, '').trim()
export function aula(src) {
  const out = []; let texto = [], figs = []
  const poe = () => { if (figs.length) { out.push(`<div class="figsA n${Math.min(figs.length, 4)}">${figs.map(([f, leg]) => `<figure>${figura(f, !calm())}${leg ? `<figcaption>${esc(leg)}</figcaption>` : ''}</figure>`).join('')}</div>`); figs = [] } const t = texto.join('\n').trim(); if (t) out.push(...t.split(/\n{2,}/).map(p => `<div class="body">${rich(p)}</div>`)); texto = [] }
  for (const l of src.split('\n')) {
    if (soFigs(l)) { if (texto.join('').trim()) poe(); for (const m of l.matchAll(FIG)) figs.push([m[1], m[2]]); continue }
    if (figs.length) poe()
    if (l.startsWith('## ')) { poe(); out.push(`<h2>${esc(l.slice(3))}</h2>`) }
    else if (l.startsWith('> ')) { poe(); const [, r, t] = l.slice(2).match(/^([^:]{3,60}):\s*(.*)$/) || [null, 'Repare', l.slice(2)], [, c, i] = CAIXA.find(x => x[0].test(r)) || [0, 'pq', 'lampada']; out.push(`<aside class="cx ${c}"><b>${ic(i, 20)}${esc(r)}</b><div>${rich(t[0].toUpperCase() + t.slice(1))}</div></aside>`) }
    else texto.push(l)
  }
  poe(); return out.join('')
}
export const resumo = p => `<ul class="leva">${p.itens.map((x, i) => `<li style="--i:${i}">${ic('ok', 20)}<span>${rich(x)}</span></li>`).join('')}</ul>`
