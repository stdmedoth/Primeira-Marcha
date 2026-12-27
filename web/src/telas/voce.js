// Progresso: chance de passar, domínio por tema, sequência e pontos.
import { db, cfg } from '../nucleo/store.js'
import { chance, porTema, sequencia, ultimosDias, xpTotal, MINIMO, nivel } from '../nucleo/progresso.js'
import { CONFIG } from '../../app.config.mjs'
import { QUESTOES, LICOES, CURSOS, questao } from '../conteudo/index.js'
import { dominadas } from '../nucleo/revisao.js'
import { emblema } from '../conteudo/simbolos.js'
export function voce(U) {
  const { V, esc, pl, ic } = U
  /** Conquistas: contas em cima do que já está guardado. Nada novo para gravar. */
  function conquistas() {
    const L = l => db.prog.get(l.id), passou = [...db.provas.values()].filter(p => p.passou).length, resp = [...db.dias.values()].reduce((a, d) => a + d.n, 0), dom = dominadas(id => questao.has(id)).length, med = LICOES.filter(l => L(l)?.medalha).length, best = sequencia().best
    const I = (i, cor) => `<span class="selo" style="--c:${cor}">${ic(i, 34)}</span>`
    return [...CURSOS.map(c => { const T = c.unidades.flatMap(u => u.licoes); return [emblema(c.id), c.titulo, T.filter(l => L(l)?.feita).length, T.length] }), [I('chama', '#FF7A5C'), '7 dias seguidos', best, 7], [I('raio', '#FFC445'), '15 no relâmpago', cfg.raio || 0, 15], [I('caderno', '#FF9CC7'), '20 erros dominados', dom, 20], [I('estrela', '#8FA4FF'), '10 medalhas', med, 10], [I('livro', '#62D292'), '500 respostas', resp, 500], [I('bandeira', '#58C9DC'), 'Simulado aprovado', passou, 1]]
  }
  V.voce = () => {
    const c = chance(QUESTOES), T = porTema(QUESTOES), s = sequencia(), D = ultimosDias(7), M = Math.max(1, ...D.map(d => d.n)), v = Object.values(T).reduce((a, t) => a + t.vistas, 0), pc = c == null ? 0 : Math.round(c * 100), alvo = Math.min(MINIMO, Math.ceil(QUESTOES.length * .8))
    const med = LICOES.filter(l => db.prog.get(l.id)?.medalha).length
    const N = nivel(), Q = conquistas(); return `<header class="hero sm"><h1>Você</h1></header>
    <section class="block nivelao"><span class="nvg" style="--p:${N.pct}%"><b>${N.n}</b></span><div><h2>${N.nome}</h2><small>${N.prox ? `Faltam ${N.falta} pontos para ${N.prox}` : 'Você chegou ao topo.'}</small></div></section>
    <section class="block"><h2>Se a prova fosse hoje</h2>${c == null ? `<p>Responda mais ${pl(alvo - v, 'pergunta diferente', 'perguntas diferentes')} para eu calcular sua chance de passar.</p><div class="prog cheio"><i style="width:${v / alvo * 100}%"></i></div>` : `<p class="grandao"><b data-count="${pc}">${pc}</b>% de chance de passar</p><div class="prog cheio"><i style="width:${pc}%"></i></div><p class="tip">É uma estimativa, feita com a sua última resposta em cada pergunta e o peso de cada tema. Tema pouco estudado puxa para baixo.</p>`}</section>
    <section class="block"><h2>Por tema</h2>${CONFIG.temas.map(t => { const x = T[t.id], p = x.vistas ? Math.round(x.ok / x.vistas * 100) : 0; return `<button class="kind" data-a="tema" data-v="${t.id}"><span>${esc(t.nome)}</span><b>${x.vistas ? p + '%' : 'Novo'}</b><i><u style="width:${p}%;background:${t.cor}"></u></i><small>${x.vistas} de ${x.total} perguntas vistas</small></button>` }).join('')}</section>
    <section class="block"><div class="entre"><h2>${s.now ? pl(s.now, 'dia seguido', 'dias seguidos') : 'Últimos 7 dias'}</h2>${s.now ? ic('chama') : ''}</div><div class="colunas dias" role="img" aria-label="Perguntas por dia: ${D.map(d => d.n).join(', ')}">${D.map((d, i) => `<div><b>${d.n || ''}</b><i class="${d.n >= cfg.meta ? 'sim' : ''}" style="height:${d.n ? Math.max(6, d.n / M * 90) : 3}px"></i><small>${i === 6 ? 'hoje' : new Date(d.d + 'T12:00').toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small></div>`).join('')}</div>${s.folga ? `<p class="tip">Você tem ${pl(s.folga, 'folga guardada', 'folgas guardadas')}: um dia sem estudar não quebra a sequência.</p>` : ''}</section>
    <section class="block trio"><div><b data-count="${xpTotal()}">${xpTotal()}</b><small>pontos</small></div><div><b>${med}</b><small>de ${LICOES.length} medalhas</small></div><div><b>${db.provas.size}</b><small>${db.provas.size === 1 ? 'simulado' : 'simulados'}</small></div></section>
    <section class="block"><div class="entre"><h2>Conquistas</h2><b>${Q.filter(q => q[2] >= q[3]).length} de ${Q.length}</b></div><div class="conq">${Q.map(([d, t, a, b]) => `<div class="${a >= b ? 'sim' : ''}">${d}<b>${esc(t)}</b><small>${a >= b ? 'Conquistada' : `${Math.min(a, b)} de ${b}`}</small></div>`).join('')}</div></section>`
  }
}
