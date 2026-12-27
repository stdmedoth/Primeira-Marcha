// Catálogo para consultar e treinar (aqui, placas). O conteúdo vem de conteudo/acervo.js.
import { ACERVO as C } from '../conteudo/acervo.js'
import { figura } from '../conteudo/figuras.js'
import { mistura } from '../nucleo/pergunta.js'
export function acervo(U) {
  const { V, A, esc, seg, sheet, top, draw } = U
  U.nomeAcervo = C.titulo
  const limpa = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), acha = v => C.itens.filter(x => (!v.g || x.grupo === v.g) && (!v.q || limpa(x.nome + ' ' + x.id + ' ' + x.txt).includes(limpa(v.q))))
  const itens = v => acha(v).map(x => `<button data-a="acVer" data-v="${x.id}">${figura(x.fig)}<span>${esc(x.nome)}</span></button>`).join('') || '<p class="tip">Nada com esse nome. Tente outra palavra.</p>'
  V.acervo = v => `<header class="hero sm"><h1>${esc(C.titulo)}</h1><p class="sub">${esc(C.sub)}</p></header><button class="cta wide" data-a="acTreina">Treinar ${esc(C.titulo.toLowerCase())}</button><button class="tijolo t1 deitado" data-a="raio"><span class="raio">${U.ic('raio', 34)}</span><span><b>Placa relâmpago</b><small>Quantas você acerta em 60 segundos?</small></span></button><input id="acq" type="search" placeholder="Procurar" aria-label="Procurar" value="${esc(v.q || '')}">${seg('acG', [['', 'Todas'], ...Object.entries(C.grupos).map(([k, t]) => [k, t.split(':')[0]])], v.g || '')}<div class="acervo" id="acl">${itens(v)}</div>`
  document.addEventListener('input', e => { if (e.target.id !== 'acq') return; top().q = e.target.value; document.querySelector('#acl').innerHTML = itens(top()) })
  Object.assign(A, {
    acG: g => { top().g = g; draw() },
    acVer: id => { const x = C.itens.find(y => y.id === id); sheet(`<div class="ganhou"><div class="figura">${figura(x.fig)}</div><h2>${esc(x.nome)}</h2><p class="tip">${esc(x.id)}. ${esc(C.grupos[x.grupo])}</p><p>${esc(x.txt)}</p></div><button class="cta wide" data-a="closeSheet">Fechar</button>`) },
    /** Perguntas montadas na hora: a figura e quatro nomes. As erradas vêm primeiro do mesmo grupo, para não ser óbvio. */
    acTreina: () => { const v = top(), base = v.g ? C.itens.filter(x => x.grupo === v.g) : C.itens; U.abreLista('acervo', C.titulo, [], '', mistura(base).slice(0, 10).map(x => ({ q: C.pergunta, fig: x.fig, certa: x.nome, erradas: [...mistura(C.itens.filter(y => y.grupo === x.grupo && y.nome !== x.nome)), ...C.itens.filter(y => y.grupo !== x.grupo)].slice(0, 3).map(y => y.nome), ex: x.txt }))) },
  })
}
