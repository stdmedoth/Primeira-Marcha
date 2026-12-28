// A primeira tela: uma rua com o personagem do módulo atual, o que fazer agora e as missões do dia.
import { db, cfg } from '../nucleo/store.js'
import { paraHoje, revistosHoje, caderno } from '../nucleo/revisao.js'
import { doDia, sequencia, chance, dia, nivel } from '../nucleo/progresso.js'
import { boneco } from '../nucleo/elenco.js'
import { CONFIG } from '../../app.config.mjs'
import { QUESTOES, LICOES, questao } from '../conteudo/index.js'
import { rua, simbolo } from '../conteudo/simbolos.js'
const existe = id => questao.has(id)
export const diasAteProva = () => cfg.prova ? Math.round((new Date(cfg.prova + 'T12:00') - new Date(dia() + 'T12:00')) / 864e5) : null
export function hoje(U) {
  const { V, A, pl, esc, ic } = U
  const proxima = () => LICOES.find(l => !db.prog.get(l.id)?.feita && U.livre(l.curso, l.n))
  /** A melhor coisa a fazer agora: simulado parado, erros que voltaram, lição nova, medalha, simulado. */
  function agora() {
    if (cfg.sim) return { t: 'Continuar o simulado', a: 'simSegue', sub: `Você parou na questão ${cfg.sim.i + 1} de ${cfg.sim.ids.length}.`, fala: 'Seu simulado ficou aberto. O relógio não para!' }
    const r = paraHoje(existe).length; if (r) return { t: `Revisar ${pl(Math.min(r, 20), 'erro', 'erros')}`, a: 'revisar', sub: 'Voltaram hoje, na hora certa de lembrar.', fala: 'Seus erros voltaram. Hoje eles viram acertos.' }
    const l = proxima(); if (l) return { t: esc(l.titulo), a: 'licao', v: l.id, l, sub: `${esc(l.curso.titulo)}, ${l.min} minutos`, fala: db.prog.size ? 'A próxima lição está pronta. Bora?' : l.curso.fala }
    const m = LICOES.find(x => db.prog.get(x.id)?.feita && !db.prog.get(x.id)?.medalha); if (m) return { t: `Medalha: ${esc(m.titulo)}`, a: 'desafio', v: m.id, l: m, sub: '10 perguntas', fala: 'Falta a medalha desta aqui.' }
    return { t: 'Fazer um simulado', a: 'tab', v: 'simulado', sub: `${CONFIG.prova.questoes} questões, como na prova`, fala: 'Você viu tudo. Agora é treinar como na prova.' }
  }
  function missoes(d) {
    const falta = paraHoje(existe).length, rev = revistosHoje(), alvo = Math.min(20, falta + rev), M = [['livro', 'Fazer uma lição', d.li, 1], ['alvo', `Responder ${cfg.meta} perguntas`, d.n, cfg.meta], alvo ? ['volta2', 'Revisar os erros de hoje', rev, alvo] : ['estrela', 'Acertar 10 perguntas', d.ok, 10]]
    const n = M.filter(m => m[2] >= m[3]).length
    return `<section class="block missoes"><div class="entre"><h2>${n === 3 ? 'Missões cumpridas!' : 'Missões de hoje'}</h2><span class="trinca" role="img" aria-label="${n} de 3">${[0, 1, 2].map(i => `<i class="${i < n ? 'sim' : ''}"></i>`).join('')}</span></div>${M.map(([i, t, a, b]) => { const ok = a >= b; return `<div class="missao ${ok ? 'ok' : ''}"><span class="mic">${ic(ok ? 'ok' : i, 22)}</span><span><b>${t}</b><span class="prog cheio"><i style="width:${Math.min(100, a / b * 100)}%"></i></span></span><small>${Math.min(a, b)}/${b}</small></div>` }).join('')}</section>`
  }
  V.hoje = () => {
    const d = doDia(), s = sequencia(), x = agora(), falta = diasAteProva(), ch = chance(QUESTOES), N = nivel(), cad = caderno(existe).length, cor = x.l?.curso.cor || '#8FA4FF', quem = x.l?.curso.guia || CONFIG.guia
    const oi = falta === 0 ? 'A prova é hoje!' : falta > 0 ? `${falta === 1 ? 'Falta 1 dia' : `Faltam ${falta} dias`} para a prova` : s.now > 1 ? pl(s.now, 'dia seguido', 'dias seguidos') : db.prog.size ? 'Que bom ver você' : 'Vamos começar?'
    return `<div class="bar topo"><button class="chip nv" data-a="tab" data-v="voce" aria-label="Nível ${N.n}, ${N.nome}"><i style="--p:${N.pct}%">${N.n}</i>${N.nome}</button><span></span><button class="chip fogo ${s.hoje ? 'aceso' : ''}" data-a="tab" data-v="voce" aria-label="${pl(s.now, 'dia seguido', 'dias seguidos')}">${ic('chama', 20)} ${s.now}</button>${U.btnIc('ajustes', 'ajuste', 'Ajustes')}</div>
    <section class="palco">${rua(cor)}<div class="palcoT"><h1>${oi}</h1><p class="dito">${x.fala}</p></div><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(quem, { h: d.n >= cfg.meta ? 'feliz' : 'ok' })}</button></section>
    <button class="agora" style="--c:${cor}" data-a="${x.a}" data-v="${x.v || ''}"><span class="ag">${x.l ? simbolo(x.l.id) : ic(x.a === 'revisar' ? 'volta2' : 'alvo', 34)}</span><span><b>${x.t}</b><small>${x.sub}</small></span><span class="vai">${ic('volta', 24)}</span></button>
    ${missoes(d)}
    <div class="dupla"><button class="tijolo t1" data-a="raio"><span class="raio">${ic('raio', 40)}</span><b>Placa relâmpago</b><small>${cfg.raio ? `Recorde: ${cfg.raio}` : '60 segundos'}</small></button><button class="tijolo t2" data-a="caderno"><span class="cadern">${ic('caderno', 40)}</span><b>Caderno de erros</b><small>${cad ? `${cad} para dominar` : 'Vazio por enquanto'}</small></button></div>
    ${ch == null ? '' : `<button class="block linhaB" data-a="tab" data-v="voce">${ic('alvo')}<span><b>${Math.round(ch * 100)}% de chance de passar hoje</b><small>Estimativa pelas suas respostas</small></span></button>`}
    ${CONFIG.jornada.etapas.length ? `<button class="block linhaB" data-a="jornada">${ic('rota')}<span><b>${esc(CONFIG.jornada.titulo)}</b><small>${CONFIG.jornada.etapas.filter(e => db.etapas.has(e.id)).length} de ${CONFIG.jornada.etapas.length} etapas</small></span></button>` : ''}`
  }
  A.ajustes = () => U.go('ajustes')
}
