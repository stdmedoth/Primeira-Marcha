// O simulado: igual à prova. Sem dizer se acertou, com relógio, podendo pular, marcar e voltar.
import { db, cfg, setCfg, put } from '../nucleo/store.js'
import { responde } from '../nucleo/revisao.js'
import { conta, divide, dia, PONTOS } from '../nucleo/progresso.js'
import { mistura } from '../nucleo/pergunta.js'
import { rich } from '../nucleo/render.js'
import { figura } from '../conteudo/figuras.js'
import { boneco } from '../nucleo/elenco.js'
import { emblema } from '../conteudo/simbolos.js'
import { som } from '../nucleo/som.js'
import { confetti } from '../nucleo/fx.js'
import { CONFIG } from '../../app.config.mjs'
import { QUESTOES, questao } from '../conteudo/index.js'
export function simulado(U) {
  const { V, A, COR, go, draw, btnIc, esc, ic, sheet, closeSheet, pl, toast } = U, P = CONFIG.prova
  const provas = () => [...db.provas.values()].sort((a, b) => b.at - a.at), hojeN = () => provas().filter(p => dia(p.at) === dia()).length
  // Um simulado aberto mora em cfg.sim: { ids, ops, resp, marca, i, fim }. Fechar o app não perde nada.
  const minutos = () => P.minutos * (P.dobro && cfg.dobro ? 2 : 1)
  const S = () => cfg.sim, guarda = o => setCfg({ sim: o && { ...cfg.sim, ...o } })
  V.simulado = () => {
    const L = provas(), ult = L.slice(0, 10).reverse()
    return `<header class="hero comquem"><div><h1>Simulado</h1><p class="sub">Igual à ${esc(P.nome)}.</p></div><button class="quemb" data-a="cutuca" aria-label="Personagem">${boneco(CONFIG.guia, { h: ult.at(-1)?.passou ? 'feliz' : 'ok' })}</button></header>
    <section class="block provaB"><div class="nums"><div><b>${P.questoes}</b><small>questões</small></div><div><b>${minutos()}</b><small>minutos</small></div><div><b>${P.minimo}</b><small>para passar</small></div></div>${S() ? `<p class="tip">Você parou na questão ${S().i + 1}. O relógio continua correndo.</p><button class="cta wide" data-a="simSegue">Continuar o simulado</button><button class="ghost" data-a="simLarga">Descartar</button>` : `<button class="cta wide" data-a="simNovo">Começar</button><p class="tip">As respostas aparecem só no fim.</p>`}</section>
    ${ult.length ? `<section class="block"><h2>Seus resultados</h2><div class="colunas" role="img" aria-label="Acertos: ${ult.map(p => p.ok).join(', ')}">${ult.map(p => `<div><b>${p.ok}</b><i class="${p.passou ? 'sim' : ''}" style="height:${Math.max(4, p.ok / p.n * 110)}px"></i></div>`).join('')}<u style="bottom:${P.minimo / P.questoes * 110}px"></u></div><p class="tip">A linha marca os ${P.minimo} acertos que aprovam.</p>${L.slice(0, 5).map(p => `<button class="item" data-a="simVer" data-v="${p.id}"><span><b>${p.ok} de ${p.n}</b>, ${p.passou ? 'aprovado' : 'ainda não'}</span><small>${new Date(p.at).toLocaleDateString('pt-BR')}</small></button>`).join('')}</section>` : ''}
    <section class="block"><h2>Treinar por tema</h2>${CONFIG.temas.map(t => `<button class="temaB" style="--c:${t.cor}" data-a="tema" data-v="${t.id}">${emblema(t.emblema)}<span>${esc(t.nome)}</span>${ic('volta', 18)}</button>`).join('')}</section>`
  }
  const novo = () => {
    // Sorteia na proporção dos temas. Se um tema tem poucas perguntas no banco, as outras completam.
    const D = divide(P.questoes), ids = []; for (const t in D) ids.push(...mistura(QUESTOES.filter(q => q.tema === t)).slice(0, D[t]).map(q => q.id))
    for (const q of mistura(QUESTOES)) if (ids.length < P.questoes && !ids.includes(q.id)) ids.push(q.id)
    const O = mistura(ids); setCfg({ sim: { ids: O, ops: O.map(() => mistura([0, 1, 2, 3])), resp: {}, marca: {}, i: 0, ini: Date.now(), fim: Date.now() + minutos() * 6e4 } })
  }
  const opcoes = q => [q.certa, ...q.erradas]
  COR.sim = () => '#8FA4FF'
  V.sim = () => {
    const s = S(), q = questao.get(s.ids[s.i]); if (!q) { guarda(null); return V.simulado() } // a pergunta saiu do banco numa atualização
    return `<div class="bar">${btnIc('back', 'x', 'Sair do simulado')}<span class="rel" id="rel" role="timer"></span><button class="chip" data-a="simGrade">${ic('grade', 18)} ${s.i + 1}/${s.ids.length}</button></div>
    <article class="face"><div class="q">${rich(q.q)}</div>${q.fig ? `<div class="figura">${figura(q.fig)}</div>` : ''}<div class="opts">${s.ops[s.i].map(k => `<button data-a="simResp" data-v="${k}" aria-pressed="${s.resp[q.id] === k}">${esc(opcoes(q)[k])}</button>`).join('')}</div>
    <button class="mini" data-a="simMarca" aria-pressed="${!!s.marca[q.id]}">${ic('bandeira', 18)} ${s.marca[q.id] ? 'Marcada para rever' : 'Marcar para rever'}</button></article>
    <footer class="foot"><button class="ghost" data-a="simAnda" data-v="-1" ${s.i ? '' : 'disabled'}>Anterior</button>${s.i < s.ids.length - 1 ? '<button class="cta" data-a="simAnda" data-v="1">Próxima</button>' : '<button class="cta" data-a="simGrade">Terminar</button>'}</footer>`
  }
  let tique
  U.after.sim = () => { clearInterval(tique); const f = () => { const r = document.querySelector('#rel'), s = S(); if (!r || !s) return clearInterval(tique); const ms = Math.max(0, s.fim - Date.now()), m = Math.floor(ms / 6e4); r.textContent = `${m}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`; r.classList.toggle('pouco', ms < 3e5); if (!ms) { clearInterval(tique); toast('O tempo acabou'); entrega() } }; f(); tique = setInterval(f, 500) }
  function entrega() {
    const s = S(); if (!s) return; closeSheet(); const temas = {}, erros = []; let ok = 0
    for (const id of s.ids) { const q = questao.get(id); if (!q) continue; const r = s.resp[id] === 0, t = temas[q.tema] ??= [0, 0]; t[1]++; if (r) { t[0]++; ok++ } else erros.push(id); if (s.resp[id] != null) responde(id, r) }
    const n = s.ids.length, r = Object.keys(s.resp).length, p = { id: 'p' + s.ini, at: Date.now(), ok, n, ms: Date.now() - s.ini, passou: ok >= Math.ceil(n * P.minimo / P.questoes), temas, erros, resp: s.resp }
    put('provas', p); conta({ n: r, ok, xp: PONTOS.simulado + ok * PONTOS.certa }); setCfg({ sim: null }); U.troca('simFim', { id: p.id }); som(p.passou ? 'medalha' : 'refazer'); if (p.passou) confetti(true); U.replan()
  }
  COR.simFim = v => db.provas.get(v.id).passou ? '#62D292' : '#FFC445'
  V.simFim = v => {
    const p = db.provas.get(v.id), pior = Object.entries(p.temas).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1])[0], E = p.erros.map(id => questao.get(id)).filter(Boolean)
    return `<div class="bar">${btnIc('back', 'volta', 'Voltar')}<span></span></div><header class="hero comquem tinta"><div><h1>${p.passou ? 'Aprovado!' : 'Ainda não'}</h1><p>${p.ok} de ${p.n} certas, em ${pl(Math.max(1, Math.round(p.ms / 6e4)), 'minuto', 'minutos')}. ${p.passou ? '' : `Faltaram ${pl(P.minimo - p.ok, 'acerto', 'acertos')}.`}</p></div><span class="quemb">${boneco(CONFIG.guia, { h: p.passou ? 'feliz' : 'pensa' })}</span></header>
    <section class="paper"><h2>Por tema</h2>${CONFIG.temas.filter(t => p.temas[t.id]).map(t => { const [a, b] = p.temas[t.id]; return `<div class="kind"><span>${esc(t.nome)}</span><b>${a} de ${b}</b><i><u style="width:${a / b * 100}%;background:${t.cor}"></u></i></div>` }).join('')}
    ${pior && pior[1][0] < pior[1][1] ? `<button class="soft" data-a="tema" data-v="${pior[0]}">Treinar ${esc(CONFIG.temas.find(t => t.id === pior[0]).nome.toLowerCase())}</button>` : ''}
    ${E.length ? `<h2>O que você errou</h2>${E.map(q => { const r = p.resp?.[q.id]; return `<details class="erro"><summary>${esc(q.q)}</summary><div>${q.fig ? `<div class="figura">${figura(q.fig)}</div>` : ''}<p class="no">${r == null ? 'Você deixou em branco.' : `Você marcou: ${esc(opcoes(q)[r])}`}</p><p class="ok">Certa: ${esc(q.certa)}</p><p>${rich(q.ex)}</p><small>${esc(q.fonte)}</small></div></details>` }).join('')}` : ''}</section>`
  }
  U.saidas.sim = () => true
  Object.assign(A, {
    simNovo: () => { if (hojeN() >= U.limite('simuladosPorDia')) return sheet(`<h2>O simulado grátis de hoje já foi</h2><p>No plano gratuito é ${pl(U.limite('simuladosPorDia'), 'simulado', 'simulados')} por dia. Treinar por tema continua livre.</p><button class="cta wide" data-a="premium">Ver o Premium</button><button class="ghost" data-a="closeSheet">Agora não</button>`); novo(); go('sim') },
    simSegue: () => { S() && (S().fim < Date.now() ? (go('sim'), entrega()) : go('sim')) }, simLarga: () => { setCfg({ sim: null }); draw() },
    simResp: k => { const s = S(), id = s.ids[s.i]; guarda({ resp: { ...s.resp, [id]: +k } }); som('passo'); draw() },
    simMarca: () => { const s = S(), id = s.ids[s.i]; guarda({ marca: { ...s.marca, [id]: !s.marca[id] } }); draw() },
    simAnda: d => { guarda({ i: Math.min(S().ids.length - 1, Math.max(0, S().i + +d)) }); draw(true) },
    simIr: i => { guarda({ i: +i }); closeSheet(); draw(true) },
    simGrade: () => { const s = S(), falta = s.ids.filter(id => s.resp[id] == null).length; sheet(`<h2>${falta ? `${pl(falta, 'questão', 'questões')} sem resposta` : 'Tudo respondido'}</h2><div class="gradeQ">${s.ids.map((id, i) => `<button data-a="simIr" data-v="${i}" class="${s.resp[id] != null ? 'foi' : ''} ${s.marca[id] ? 'marca' : ''}" ${i === s.i ? 'aria-current="true"' : ''}>${i + 1}</button>`).join('')}</div><button class="cta wide" data-a="simEntrega">Entregar</button><button class="ghost" data-a="closeSheet">Voltar para a prova</button>`) },
    simEntrega: () => entrega(), simVer: id => go('simFim', { id }),
  })
}
