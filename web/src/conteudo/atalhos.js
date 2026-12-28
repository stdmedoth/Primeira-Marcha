// Atalhos para escrever menos nas lições e no banco. Cada um devolve o formato explicado em docs/2-CONTEUDO.md.
export const T = (titulo, txt, fig) => ({ t: 'texto', titulo, txt, fig })
/** Aula: teoria completa, com subtítulos, figuras e destaques. O formato está em docs/2-CONTEUDO.md. */
export const AULA = (titulo, txt) => ({ t: 'aula', titulo, txt: txt.trim() })
/** O que levar da lição. Vem antes das perguntas finais. */
export const RESUMO = itens => ({ t: 'resumo', itens })
export const P = (q, certa, erradas, ex, fig) => ({ t: 'pergunta', q, certa, erradas, ex, fig })
export const VF = (q, certa, ex, fig) => ({ t: 'vf', q, certa, ex, fig })
export const QUAL = (q, figs, certa, ex) => ({ t: 'toque', q, figs, certa, ex })
export const LIGA = (q, pares, ex) => ({ t: 'pares', q, pares, ex })
export const ORDEM = (q, itens, ex) => ({ t: 'ordenar', q, itens, ex })
export const ESCREVE = (q, certa, ex, fig) => ({ t: 'digitar', q, certa, ex, fig })
export const licao = (id, titulo, min, passos) => ({ id, titulo, min, passos })
/**
 * Perguntas de uma lição: banco('sin', 'sinal')('placas-reg', 'fonte padrão', [ [num, nivel, q, certa, [3 erradas], ex, fig, fonte], ... ])
 * `num` vira o id (sin-101) e NUNCA muda nem é reaproveitado depois de publicado. fig e fonte são opcionais.
 */
export const banco = (prefixo, tema) => (licao, fonte, linhas) => linhas.map(([num, nivel, q, certa, erradas, ex, fig, f]) => ({ id: `${prefixo}-${String(num).padStart(3, '0')}`, licao, tema, nivel, q, certa, erradas, ex, ...(fig && { fig }), fonte: f || fonte }))
