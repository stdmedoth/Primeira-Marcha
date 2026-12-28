// Confere o conteúdo antes de publicar: node confere.mjs
// ERRO impede a publicação. AVISO pede uma olhada.
import { CONFIG } from './app.config.mjs'
import { CURSOS, QUESTOES, LICOES } from './src/conteudo/index.js'
import { ACERVO } from './src/conteudo/acervo.js'
import { figura } from './src/conteudo/figuras.js'
const FIG = /\[\[([^\]|]+)(?:\|([^\]]*))?\]\]/g
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
const E = [], W = [], erro = (o, m) => E.push(`${o}: ${m}`), aviso = (o, m) => W.push(`${o}: ${m}`), temas = new Set(CONFIG.temas.map(t => t.id)), ids = new Set(), licoes = new Set(LICOES.map(l => l.id))
const figOk = (o, f) => { if (f && !figura(f)) erro(o, `a figura "${f}" não existe`) }
/** Texto escrito com pressa costuma ter estes sinais. */
const texto = (o, s) => { if (!s?.trim()) return erro(o, 'texto vazio'); if (/undefined|\bTODO\b|XXX|[Ll]orem ipsum/.test(s)) erro(o, 'texto por terminar: ' + s.slice(0, 50)); if (/—/.test(s)) aviso(o, 'travessão no texto'); if (/ {2}|\s[,.!?]/.test(s.replace(/\n/g, ''))) aviso(o, 'espaço sobrando') }
function escolha(o, certa, erradas, ex, minimo = 3) {
  for (const s of [certa, ...erradas, ex]) texto(o, String(s))
  if (erradas.length !== minimo) erro(o, `precisa de ${minimo} alternativas erradas, tem ${erradas.length}`)
  const T = [certa, ...erradas].map(s => String(s).trim().toLowerCase()); if (new Set(T).size !== T.length) erro(o, 'alternativas repetidas')
  if (T.some(s => /todas as (alternativas|anteriores)|nenhuma das (alternativas|anteriores)/.test(s))) erro(o, 'não use "todas as anteriores": a ordem é sorteada')
}
const vistas = new Map(); let longa = 0
for (const q of QUESTOES) {
  const o = q.id || 'sem id'
  if (!/^[a-z0-9]+-\d+$/.test(q.id || '')) erro(o, 'id precisa ser como sin-001'); if (ids.has(q.id)) erro(o, 'id repetido'); ids.add(q.id)
  if (!temas.has(q.tema)) erro(o, `tema "${q.tema}" não está em app.config.mjs`); if (q.licao && !licoes.has(q.licao)) erro(o, `a lição "${q.licao}" não existe`); if (![1, 2, 3].includes(q.nivel)) erro(o, 'nivel vai de 1 a 3')
  texto(o, q.q); escolha(o, q.certa, q.erradas, q.ex); figOk(o, q.fig); if (!q.fonte) erro(o, 'falta a fonte')
  const k = (q.q + '|' + (q.fig || '')).toLowerCase(); if (vistas.has(k)) erro(o, 'mesma pergunta que ' + vistas.get(k)); vistas.set(k, o)
  const m = Math.max(...q.erradas.map(x => x.length)); if (q.certa.length > m * 1.25 && q.certa.length > 24) { longa++; aviso(o, 'a certa é bem mais longa que as outras e se entrega') }
}
const TIPOS = { texto: ['titulo', 'txt'], aula: ['titulo', 'txt'], resumo: ['itens'], pergunta: ['q', 'certa', 'erradas', 'ex'], vf: ['q', 'certa', 'ex'], toque: ['q', 'figs', 'certa', 'ex'], pares: ['q', 'pares', 'ex'], ordenar: ['q', 'itens', 'ex'], digitar: ['q', 'certa', 'ex'] }, lids = new Set()
for (const c of CURSOS) for (const [n, u] of c.unidades.entries()) for (const l of u.licoes) {
  const o = `${c.id}/${l.id}`; if (lids.has(l.id)) erro(o, 'id de lição repetido'); lids.add(l.id)
  const nq = QUESTOES.filter(q => q.licao === l.id).length; if (nq < 10) erro(o, `o desafio da medalha precisa de 10 perguntas no banco com licao: '${l.id}', tem ${nq}`)
  if (l.passos.length < 4 || l.passos.length > 18) aviso(o, `${l.passos.length} passos: o bom é de 5 a 10`); let seguidos = 0
  l.passos.forEach((p, i) => {
    const w = `${o} passo ${i + 1}`, T = TIPOS[p.t]; if (!T) return erro(w, `tipo "${p.t}" não existe`); for (const k of T) if (p[k] === undefined) erro(w, `falta "${k}"`); figOk(w, p.fig)
    if (p.t === 'resumo') { if (p.itens.length < 3) aviso(w, 'resumo com menos de 3 itens'); p.itens.forEach(x => texto(w, x)); return }
    if (p.t === 'aula') {
      texto(w, p.txt); for (const m of p.txt.matchAll(FIG)) figOk(w, m[1].trim()); const n = p.txt.split(/\s+/).length; if (n < 80) aviso(w, `aula rasa (${n} palavras)`); if (n > 420) aviso(w, `aula longa (${n} palavras): divida em duas`)
      const prox = l.passos[i + 1]; if (!prox || ['aula', 'resumo'].includes(prox.t)) erro(w, 'aula sem pergunta logo depois'); seguidos = 0; return
    }
    if (p.t === 'texto') { texto(w, p.txt); if (++seguidos > 2) aviso(w, 'três textos seguidos sem exercício'); if (p.txt.length > 420) aviso(w, `texto longo (${p.txt.length} letras): divida em dois`) } else { seguidos = 0; texto(w, p.q); texto(w, p.ex) }
    if (p.t === 'pergunta') escolha(w, p.certa, p.erradas, p.ex); if (p.t === 'vf' && typeof p.certa !== 'boolean') erro(w, 'certa precisa ser true ou false')
    if (p.t === 'toque') { p.figs.forEach(f => figOk(w, f)); if (!p.figs.includes(p.certa)) erro(w, 'a certa não está entre as figuras') }
    if (p.t === 'pares') { if (p.pares.length < 3 || p.pares.length > 5) erro(w, 'use de 3 a 5 pares'); for (const x of p.pares.flat()) if (x.startsWith('fig:')) figOk(w, x.slice(4)); if (new Set(p.pares.flat()).size !== p.pares.length * 2) erro(w, 'item repetido nos pares') }
    if (p.t === 'ordenar' && (p.itens.length < 3 || new Set(p.itens).size !== p.itens.length)) erro(w, 'use 3 ou mais itens, sem repetir'); if (p.t === 'digitar' && !Array.isArray(p.certa)) erro(w, 'certa precisa ser uma lista de respostas aceitas')
  })
  void n
}
for (const x of ACERVO.itens) { const o = 'acervo ' + x.id; figOk(o, x.fig); if (!x.nome) erro(o, 'sem nome'); texto(o, x.txt); if (!ACERVO.grupos[x.grupo]) erro(o, 'grupo não existe') }
if (ACERVO.itens.length < 4) erro('acervo', 'precisa de pelo menos 4 itens'); if (new Set(ACERVO.itens.map(x => x.nome)).size !== ACERVO.itens.length) erro('acervo', 'dois itens com o mesmo nome')
if (QUESTOES.length < CONFIG.prova.questoes) erro('banco', `o simulado pede ${CONFIG.prova.questoes} perguntas, o banco tem ${QUESTOES.length}`); for (const t of temas) if (!QUESTOES.some(q => q.tema === t)) erro('banco', `nenhuma pergunta do tema "${t}"`)
// Um id publicado nunca pode sumir nem mudar: o progresso das pessoas está preso a ele.
const reg = new URL('./ids-publicados.json', import.meta.url), agora = [...ids, ...lids].sort()
if (existsSync(reg)) for (const i of JSON.parse(readFileSync(reg, 'utf8'))) if (!ids.has(i) && !lids.has(i)) erro(i, 'este id já foi publicado e sumiu')
if (process.argv.includes('--publicar') && !E.length) { writeFileSync(reg, JSON.stringify(agora, null, 1)); console.log('ids gravados em ids-publicados.json') }
for (const w of W) console.log('AVISO', w); for (const e of E) console.log('ERRO ', e)
console.log(`${QUESTOES.length} perguntas, ${LICOES.length} lições, ${ACERVO.itens.length} itens no acervo. ${E.length} erros, ${W.length} avisos.`); void longa
process.exit(E.length ? 1 : 0)
