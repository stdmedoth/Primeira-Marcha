// O esqueleto do app: navegação, desenho das telas, folhas e avisos.
//
// Como uma tela funciona:
//   V.nome = v => `html`        desenha. `v` é o estado da tela: { s: 'nome', ...o que foi passado em go }
//   after.nome = v => {}        opcional, roda depois de desenhar (tabuleiros, relógio...)
//   A.acao = (valor, botao)     responde a <button data-a="acao" data-v="valor">
// Todo nome de ação é único no app inteiro. O console acusa se repetir.
import './style.css'
import { N, load, cfg, setCfg, watch } from './nucleo/store.js'
import { esc } from './nucleo/render.js'
import { ic } from './nucleo/icones.js'
import { calm, onda, countUp } from './nucleo/fx.js'
import { boneco } from './nucleo/elenco.js'
import { nivel, xpTotal } from './nucleo/progresso.js'
import { carrinho } from './conteudo/simbolos.js'
import { caderno } from './telas/caderno.js'
import { relampago } from './telas/relampago.js'
import { CONFIG } from '../app.config.mjs'
import { CURSOS } from './conteudo/index.js'
import { cloud } from './nucleo/cloud.js'
import { lembrar } from './nucleo/lembrar.js'
import { conta } from './telas/conta.js'
import { premium } from './telas/premium.js'
import { comeco } from './telas/comeco.js'
import { hoje } from './telas/hoje.js'
import { aprender } from './telas/aprender.js'
import { licao } from './telas/licao.js'
import { lista } from './telas/lista.js'
import { simulado } from './telas/simulado.js'
import { acervo } from './telas/acervo.js'
import { voce } from './telas/voce.js'
import { ajustes } from './telas/ajustes.js'

const $ = (s, r = document) => r.querySelector(s), app = $('#app'), layer = $('#layer')
const unico = tipo => new Proxy({}, { set(t, k, v) { if (k in t) console.error(`${tipo} repetida: ${k}`); t[k] = v; return true } })
const V = unico('Tela'), after = unico('Depois da tela'), A = unico('Ação'), COR = {}, U = {}

// ---------- navegação ----------
let pilha = [{ s: 'hoje' }], fx = ''
const top = () => pilha.at(-1)
const ABAS = [['hoje', 'casa', 'Hoje'], ['aprender', 'livro', 'Aprender'], ['simulado', 'alvo', 'Simulado'], ['acervo', 'grade', null], ['voce', 'barras', 'Você']]
const go = (s, p = {}) => { top().y = scrollY; pilha.push({ s, ...p }); fx = 'vai'; draw(true) }
const back = () => { if (pilha.length > 1) pilha.pop(); else pilha = [{ s: 'hoje' }]; fx = 'vem'; draw(true); scrollTo(0, top().y || 0) }
/** Troca a tela atual sem empilhar: a volta pula ela. */
const troca = (s, p = {}) => { pilha.pop(); pilha.push({ s, ...p }); fx = 'vai'; draw(true) }
const tab = s => { pilha = [{ s }]; fx = 'aba'; draw(true) }
/** O botão Voltar do Android chama isto. Devolve false quando o app pode ser minimizado. */
window.__back = () => {
  if (layer.innerHTML) { closeSheet(); return true }
  if (U.segura?.(top())) return true // a tela pede confirmação antes de sair (simulado, lição)
  if (pilha.length > 1) { back(); return true }
  if (top().s !== 'hoje') { tab('hoje'); return true }
  return false
}

const mq = matchMedia('(prefers-color-scheme: dark)'), dark = () => cfg.theme === 'dark' || cfg.theme === 'auto' && mq.matches
let corAntes = ''
/** Redesenha a tela. `draw(true)` quando ela é nova (sobe ao topo e anima); `draw()` só atualiza, sem mexer na rolagem. */
function draw(nova) {
  const v = top(), H = document.documentElement
  H.dataset.theme = dark() ? 'dark' : 'light'; H.dataset.anim = cfg.anim
  const cheia = COR[v.s]?.(v) || '', cor = cheia || (dark() ? '#12152E' : '#EAEEF7')
  if (nova && corAntes && corAntes !== cor) onda(corAntes, cor); corAntes = cor
  H.style.setProperty('--flood', cheia || 'var(--bg)'); H.dataset.cor = cheia ? 'on' : 'off'
  app.className = 'v-' + v.s; app.dataset.fx = nova && !calm() ? fx || 'novo' : ''; if (nova) fx = ''
  let tela
  try { tela = V[v.s](v) } catch (e) { console.error(e); U.falha = String(e.stack || e).slice(0, 300); tela = `<div class="end"><span class="quemb grande">${boneco(CONFIG.guia, { h: 'triste' })}</span><h1>Esta tela tropeçou</h1><p>Seu progresso está guardado. Volte ao início e tente de novo.</p><button class="cta" data-a="tab" data-v="hoje">Ir para o início</button></div>` }
  app.innerHTML = tela + (ABAS.some(a => a[0] === v.s) ? `<nav>${ABAS.map(([k, i, l]) => `<button data-a="tab" data-v="${k}" ${k === v.s ? 'aria-current="page"' : ''}>${ic(i)}<span>${esc(l || U.nomeAcervo)}</span></button>`).join('')}</nav>` : '')
  if (nova) scrollTo(0, 0)
  try { N.bars(cor, !!cheia || !dark()) } catch { /* navegador */ }
  try { after[v.s]?.(v) } catch (e) { fail(e) }
  if (nova) app.querySelectorAll('[data-count]').forEach(countUp)
}
mq.addEventListener('change', () => draw())

// ---------- avisos e folhas ----------
let tAviso
function toast(m, ruim) { const t = $('#toast'); t.textContent = m; t.className = 'on' + (ruim ? ' bad' : ''); clearTimeout(tAviso); tAviso = setTimeout(() => { t.className = '' }, ruim ? 6000 : 2600) }
const fail = e => { console.error(e); U.falha = String(e?.stack || e).slice(0, 300); toast(e?.message || 'Algo deu errado.', true) }
/** Folha que sobe de baixo. Sempre tem uma saída à vista: sem botão de fechar no conteúdo, entra um X. */
function sheet(html) { layer.innerHTML = `<div class="veil" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true">${/data-a="closeSheet"/.test(html) ? '' : `<div class="shX">${btnIc('closeSheet', 'x', 'Fechar')}</div>`}${html}</div>` }
const closeSheet = () => { layer.innerHTML = '' }
const btnIc = (a, i, rotulo, extra = '') => `<button class="round" data-a="${a}" aria-label="${rotulo}" ${extra}>${ic(i)}</button>`
const seg = (a, L, atual) => `<div class="seg" role="group">${L.map(([k, l]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(k) === String(atual)}">${l}</button>`).join('')}</div>`
const pl = (n, um, varios) => `${n} ${n === 1 ? um : varios}`
/** Personagem com balão: a fala fica ao lado, nunca por cima do conteúdo. */
const fala = (quem, txt, h = 'ok') => `<div class="mestre"><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(quem, { h })}</button><p class="dito">${txt}</p></div>`

/** Barra de progresso em forma de rua: o carro anda do ponto anterior até o novo. */
let pistaAntes = 0
const pista = pct => { const de = pct < pistaAntes ? 0 : pistaAntes; pistaAntes = pct; return `<div class="pista" role="progressbar" aria-label="Progresso" aria-valuenow="${Math.round(pct)}" style="--de:${de}%;--ate:${pct}%"><i></i>${carrinho()}<u></u></div>` }
/** Mostra o nível no fim de uma atividade, e avisa se a pessoa acabou de subir. */
const subiu = pts => { const x = xpTotal(), a = nivel(x - pts), b = nivel(x); return `<div class="nivel ${b.n > a.n ? 'novo' : ''}"><b>${b.n > a.n ? `Novo nível: ${b.nome}` : b.nome}</b><div class="prog cheio"><i style="width:${b.pct}%"></i></div>${b.prox ? `<small>Faltam ${b.falta} pontos para ${b.prox}</small>` : ''}</div>` }

Object.assign(U, { pista, subiu, V, A, after, COR, $, app, go, back, troca, tab, top, draw, toast, fail, sheet, closeSheet, btnIc, seg, pl, ic, fala, esc })
Object.assign(A, { back: () => window.__back(), tab: s => tab(s), closeSheet, cutuca: (_, b) => { const g = b.querySelector('.bon'); g.classList.remove('pula'); void g.getBoundingClientRect(); g.classList.add('pula'); U.som('cutuca') } })

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || b.disabled) return
  const folha = b.closest('.sheet'), antes = top()
  try { const f = A[b.dataset.a]; if (!f) throw new Error('Botão sem ação: ' + b.dataset.a); f(b.dataset.v, b)?.catch?.(fail) } catch (x) { return fail(x) }
  if (folha?.isConnected && top() !== antes) closeSheet() // botão da folha que leva a outra tela fecha a folha
})
addEventListener('error', e => { U.falha = String(e.error?.stack || e.message).slice(0, 300) })
let tEspaco = 0; watch.falhou = () => { if (Date.now() - tEspaco > 6e4) { tEspaco = Date.now(); toast('Não consegui salvar. Veja se falta espaço no celular.', true) } }

// ---------- começo ----------
load()
// A ordem importa pouco: cada módulo só registra telas e ações em U.
cloud(U); conta(U); premium(U); lembrar(U); acervo(U); licao(U); lista(U); simulado(U); aprender(U); hoje(U); caderno(U); relampago(U); voce(U); ajustes(U); comeco(U)
if (!cfg.pronto) pilha = [{ s: 'comeco' }]
/** Atalhos vindos do site: app/#modulo/sinais, #placas, #simulado, #raio, #caderno. */
function atalho(r) {
  const [a, b] = String(r).replace(/^#/, '').split('/'), aba = { placas: 'acervo', simulado: 'simulado', aprender: 'aprender' }[a]
  if (a === 'modulo' && CURSOS.some(c => c.id === b)) pilha = [{ s: 'aprender' }, { s: 'curso', id: b }]
  else if (aba) pilha = [{ s: aba }]; else if (a === 'raio' || a === 'caderno') { pilha = [{ s: 'hoje' }]; closeSheet(); A[a](); return true } else return false
  closeSheet(); return true
}
if (location.hash) atalho(location.hash)
addEventListener('hashchange', () => { if (atalho(location.hash)) draw(true) })
addEventListener('message', e => { if (e.source === parent && parent !== window && typeof e.data?.abrir === 'string' && atalho(e.data.abrir)) draw(true) })
draw(true); U.replan(); U.planoSync?.()
document.addEventListener('visibilitychange', () => { if (!document.hidden && top().s === 'hoje' && !layer.innerHTML) draw() })
window.__abrir = () => { if (cfg.pronto) { tab('hoje') } } // tocou na notificação
