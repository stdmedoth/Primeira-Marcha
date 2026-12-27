// TUDO o que muda de um app para outro fica aqui. Depois de editar: `node aplicar.mjs` e `node build.mjs --navegador`.
export const CONFIG = {
  nome: 'Primeira Marcha',        // PROVISÓRIO. Nome na loja e no celular
  id: 'app.primeiramarcha',                // identificador do Android. Só pode mudar ANTES da primeira publicação
  slogan: 'A teoria da prova da CNH, um passo de cada vez.',
  guia: 'caio',                    // quem aparece fora dos módulos (nomes em src/nucleo/elenco.js)
  autor: 'SEU NOME',               // responsável que aparece na política de privacidade
  corIcone: '#FFC445',             // fundo do ícone do app

  // A prova que o app prepara. O simulado imita estes números.
  prova: { nome: 'prova teórica', questoes: 30, minutos: 60, minimo: 20,
    dobro: 'Dobro do tempo no simulado (dislexia, TDAH ou autismo)' }, // texto da opção em Ajustes; vazio tira a opção

  // Temas da prova. `peso` diz quanto cada um aparece no simulado; vale a proporção entre eles.
  temas: [
    { id: 'sinal', emblema: 'sinais', nome: 'Placas e sinalização', peso: 27, cor: '#FF7A5C' },
    { id: 'circula', emblema: 'circulacao', nome: 'Circulação e direção defensiva', peso: 42, cor: '#8FA4FF' },
    { id: 'infra', emblema: 'infracoes', nome: 'Infrações e habilitação', peso: 14, cor: '#FFC445' },
    { id: 'cuida', emblema: 'cuidar', nome: 'Primeiros socorros e meio ambiente', peso: 17, cor: '#62D292' },
  ],

  // Vale quando a cobrança está ligada no servidor; sem servidor, tudo é livre.
  premium: { unidadesGratis: 1, simuladosPorDia: 1 },

  // Caminho que a pessoa percorre fora do app. Lista vazia tira a tela.
  jornada: {
    titulo: 'Sua habilitação', sub: 'Marque o que você já fez.',
    aviso: 'O passo a passo pode mudar conforme o estado. Confirme no Detran do seu.',
    etapas: [
      { id: 'abrir', titulo: 'Abrir o processo', txt: 'No app oficial CNH do Brasil ou no Detran do seu estado.' },
      { id: 'exames', titulo: 'Exames médico e psicológico', txt: 'Feitos por profissionais credenciados. A lei também passou a prever o toxicológico para A e B: confirme no seu Detran.' },
      { id: 'curso', titulo: 'Curso teórico', txt: 'Pode ser o gratuito do governo ou o de uma autoescola. Este app ajuda a estudar, mas não emite o certificado.' },
      { id: 'teorica', titulo: 'Prova teórica', txt: '30 questões, com 20 acertos para passar.' },
      { id: 'pratica', titulo: 'Aulas práticas', txt: 'No mínimo 2 horas por categoria, com instrutor autorizado.' },
      { id: 'exame', titulo: 'Exame de direção', txt: 'Aprovado, você recebe a Permissão para Dirigir, que vale 1 ano.' },
    ],
  },

  // Aparece em Ajustes > Sobre e fontes. A Play Store exige as duas coisas de quem fala de assunto do governo.
  aviso: 'Este é um app independente. Não tem ligação com o governo, com a Senatran nem com os Detrans, e não substitui o curso teórico oficial.',
  fontes: [
    ['Código de Trânsito Brasileiro (Lei 9.503/1997)', 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm'],
    ['Resolução Contran 1.020/2025', 'https://www.gov.br/transportes/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao10202025.pdf'],
    ['Resolução Contran 819/2021 (transporte de crianças)', 'https://www.gov.br/infraestrutura/pt-br/assuntos/transito/conteudo-contran/resolucoes/Resolucao8192021.pdf'],
    ['Portaria Senatran 923/2025', 'https://www.gov.br/transportes/pt-br/assuntos/transito/arquivos-senatran/portarias/2025/Portaria9232025.pdf'],
  ],
}
