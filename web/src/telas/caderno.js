// Caderno de erros: a repetição espaçada à vista. O que volta hoje, o que volta depois e o que já foi dominado.
import { caderno as fila, dominadas, emDias, seguidos, paraHoje, ACERTOS } from '../nucleo/revisao.js'
import { boneco } from '../nucleo/elenco.js'
import { line } from '../nucleo/render.js'
import { figura } from '../conteudo/figuras.js'
import { questao, licao } from '../conteudo/index.js'
import { emblema } from '../conteudo/simbolos.js'
const existe = id => questao.has(id)
export const quando = d => d === 0 ? 'hoje' : d === 1 ? 'amanhã' : `em ${d} dias`
export function caderno(U) {
  const { V, A, COR, go, btnIc, pl, esc } = U
  COR.caderno = () => '#FF9CC7'
  const passos = n => `<span class="passos" role="img" aria-label="${n} de ${ACERTOS} acertos">${Array.from({ length: ACERTOS }, (_, i) => `<i class="${i < n ? 'sim' : ''}"></i>`).join('')}</span>`
  V.caderno = () => {
    const F = fila(existe), h = paraHoje(existe).length, D = dominadas(existe).length, dias = Array(7).fill(0); for (const c of F) { const d = emDias(c); if (d < 7) dias[d]++ }
    const M = Math.max(1, ...dias), prox = F[0] && emDias(F[0]), mods = {}; for (const c of F) { const m = licao.get(questao.get(c.id).licao)?.curso; if (m) (mods[m.id] ??= { m, L: [] }).L.push(c) }
    return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><header class="hero comquem tinta"><div><h1>Caderno de erros</h1><p>${!F.length ? 'Errou, anota aqui sozinho.' : h ? `${pl(h, 'erro volta', 'erros voltam')} hoje.` : `O próximo volta ${quando(prox)}.`}</p></div><span class="quemb">${boneco('caio', { h: h ? 'ok' : 'feliz' })}</span></header>
    <section class="paper">${h ? `<button class="cta wide brilha" data-a="revisar">Revisar ${pl(Math.min(h, 20), 'erro', 'erros')}</button>` : F.length ? '<button class="soft" data-a="erros">Treinar antes da hora</button><p class="tip">O acerto adiantado ajuda, mas só conta para dominar no dia marcado.</p>' : '<p>Quando você errar uma pergunta, em qualquer lugar do app, ela vem para cá e volta no dia certo.</p>'}
    <h2>Como ela sai daqui</h2><ol class="ciclo"><li><b>Errou</b><small>volta amanhã</small></li><li><b>Acertou</b><small>volta em alguns dias</small></li><li><b>De novo</b><small>volta mais tarde</small></li><li class="fim"><b>${ACERTOS}º acerto</b><small>dominada</small></li></ol><p class="tip">Errou no meio do caminho, recomeça. Com a data da prova marcada, tudo volta pelo menos uma vez antes dela.</p>
    ${F.length ? `<h2>Próximos dias</h2><div class="colunas dias" role="img" aria-label="Erros por dia: ${dias.join(', ')}">${dias.map((n, i) => `<div><b>${n || ''}</b><i class="${i === 0 && n ? 'sim' : ''}" style="height:${n ? Math.max(8, n / M * 90) : 3}px;--i:${i}"></i><small>${i === 0 ? 'hoje' : new Date(Date.now() + i * 864e5).toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '')}</small></div>`).join('')}</div>` : ''}
    <div class="trio"><div><b data-count="${F.length}">${F.length}</b><small>no caderno</small></div><div><b data-count="${D}">${D}</b><small>${D === 1 ? 'dominada' : 'dominadas'}</small></div></div>
    ${Object.values(mods).map(({ m, L }) => `<details class="modE"><summary>${emblema(m.id)}<span><b>${esc(m.titulo)}</b><small>${pl(L.length, 'erro', 'erros')}</small></span></summary>${L.slice(0, 30).map(c => { const q = questao.get(c.id); return `<div class="umE">${q.fig ? `<span class="mfig">${figura(q.fig)}</span>` : ''}<span>${line(q.q)}<small>${passos(seguidos(c))} volta ${quando(emDias(c))}</small></span></div>` }).join('')}${L.length > 30 ? `<p class="tip">E mais ${L.length - 30}.</p>` : ''}</details>`).join('')}</section>`
  }
  A.caderno = () => go('caderno')
}
