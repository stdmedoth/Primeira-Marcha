// Junta o conteúdo. Curso novo: crie o arquivo em cursos/, o banco em banco/, e acrescente os dois aqui.
import sinais from './cursos/sinais.js'
import circulacao from './cursos/circulacao.js'
import defensiva from './cursos/defensiva.js'
import infracoes from './cursos/infracoes.js'
import cuidar from './cursos/cuidar.js'
import carro from './cursos/carro.js'
import sinal from './banco/sinal.js'
import sinal2 from './banco/sinal2.js'
import circula from './banco/circula.js'
import circula2 from './banco/circula2.js'
import infra from './banco/infra.js'
import infra2 from './banco/infra2.js'
import cuida from './banco/cuida.js'
import cuida2 from './banco/cuida2.js'

export const CURSOS = [sinais, circulacao, defensiva, infracoes, cuidar, carro]
export const QUESTOES = [...sinal, ...sinal2, ...circula, ...circula2, ...infra, ...infra2, ...cuida, ...cuida2]

export const questao = new Map(QUESTOES.map(q => [q.id, q]))
export const LICOES = CURSOS.flatMap(c => c.unidades.flatMap((u, n) => u.licoes.map(l => ({ ...l, curso: c, unidade: u, n }))))
export const licao = new Map(LICOES.map(l => [l.id, l]))
/** Os exercícios das lições também podem ir para o caderno de erros. O id sai do texto: mudou o enunciado, é outra pergunta. */
const marca = s => { let h = 5381; for (const c of s) h = (h * 33 ^ c.charCodeAt(0)) >>> 0; return h.toString(36) }
for (const l of LICOES) for (const p of l.passos) if (!['texto', 'aula', 'resumo'].includes(p.t)) { p.id = `passo-${l.id}-${marca(p.q + JSON.stringify(p.certa ?? p.itens ?? p.pares) + (p.fig || ''))}`; p.licao = l.id; questao.set(p.id, p) }
export const daLicao = id => QUESTOES.filter(q => q.licao === id)
