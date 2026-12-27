// Lembretes. A tela monta o plano dos próximos dias, e o Android só mostra na hora marcada, mesmo sem internet.
import { N, cfg, setCfg } from './store.js'
import { sequencia } from './progresso.js'
import { inicioDoDia, somaDias, caderno, emDias } from './revisao.js'
import { questao } from '../conteudo/index.js'
import { diasAteProva } from '../telas/hoje.js'
/** {n} perguntas da meta, {f} dias até a prova, {s} dias seguidos. */
const FRASES = {
  dia: [['Hora de estudar', '{n} perguntas e a meta de hoje está feita.'], ['Cinco minutinhos?', 'Uma lição curta já conta.'], ['O que você viu ontem quer ficar', 'Uma revisão agora ajuda a não esquecer.'], ['Bora?', 'Quem estuda um pouco por dia chega tranquilo na prova.'], ['Você lembra desta placa?', 'Treine dez placas em três minutos.']],
  prova: [['Faltam {f} dias para a prova', 'Que tal um simulado hoje?'], ['A prova está chegando', 'São {f} dias. Revise o que você mais errou.']],
  erros: [['Seus erros voltaram', '{r} para revisar hoje. É rápido.'], ['Lembra dessas?', 'Você errou {r}. Hoje é dia de acertar.']],
  risco: [['Sua sequência de {s} dias acaba hoje', 'Uma resposta já salva.']], tres: [['Três dias sem estudar', 'Volte com uma lição curta.']], semana: [['Uma semana parado', 'Recomece com cinco perguntas. Só cinco.']],
}
const conf = () => ({ on: false, hora: 19, ...cfg.lembrete }), tem = () => typeof N.lembretes === 'function'
export function plano(agora = Date.now()) {
  const c = conf(); if (!c.on) return []
  const C = caderno(id => questao.has(id)), erros = i => C.filter(x => emDias(x) <= i).length
  const s = sequencia(), falta = diasAteProva(), L = [], em = (i, h) => { const d = new Date(somaDias(inicioDoDia(agora), i)); d.setHours(h, 0, 0, 0); return +d }
  const poe = (i, h, tipo, x = {}) => { const [t, u] = FRASES[tipo][(new Date(agora).getDate() + i) % FRASES[tipo].length], f = z => z.replace(/\{(\w)\}/g, (_, k) => ({ n: cfg.meta, s: s.now, ...x })[k]); const q = em(i, h); if (q > agora) L.push({ t: q, titulo: f(t), texto: f(u), tipo: tipo === 'prova' || tipo === 'erros' ? 'dia' : tipo }) }
  for (let i = s.hoje ? 1 : 0; i < 3; i++) falta > i + 1 && falta - i <= 7 ? poe(i, c.hora, 'prova', { f: falta - i }) : erros(i) ? poe(i, c.hora, 'erros', { r: erros(i) }) : poe(i, c.hora, 'dia')
  if (s.now > 2) poe(s.hoje ? 1 : 0, 21, 'risco')
  poe(3, c.hora, 'tres'); poe(7, c.hora, 'semana')
  return L.sort((a, b) => a.t - b.t)
}
export function lembrar(U) {
  const { A, seg, draw, toast } = U
  U.replan = () => { if (tem()) try { N.lembretes(JSON.stringify(plano())) } catch (e) { console.warn(e) } }
  U.blocoLembrete = () => { if (!tem()) return ''; const c = conf(); return `<div class="fld"><span>Lembrete diário</span>${seg('lemHora', [['0', 'Desligado'], ['8', '8h'], ['12', '12h'], ['19', '19h'], ['21', '21h']], c.on ? c.hora : 0)}</div>` }
  let quer = 0; window.__aviso = ok => { if (ok) setCfg({ lembrete: { on: true, hora: quer || 19 } }); else toast('Os avisos estão bloqueados. Libere nos ajustes do Android.', true); U.replan(); draw() }
  A.lemHora = h => { quer = +h; if (!quer) { setCfg({ lembrete: { on: false, hora: conf().hora } }); U.replan(); return draw() } N.avisoEstado() === 'sim' ? window.__aviso(true) : N.avisoPedir() }
}
