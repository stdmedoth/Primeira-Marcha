// Curso 6: o veículo. Luzes do painel, sistemas e manutenção.
import { T, P, VF, QUAL, LIGA, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'carro', titulo: 'O carro', sub: 'Luzes do painel, peças e manutenção.', guia: 'raul', fala: 'Quarenta anos de oficina. O carro avisa antes de quebrar.', cor: '#C2A0FF',
  unidades: [
    { titulo: 'Conheça a máquina', sub: 'O básico, sem sujar as mãos.', licoes: [
      licao('painel', 'As luzes do painel', 5, [
        T('A cor já diz muito', '**Vermelha:** pare assim que for seguro.\n\n**Amarela:** verifique logo.\n\n**Verde ou azul:** algo está ligado.'),
        T('Óleo', 'Pressão do **óleo** baixa. Pare e desligue: o motor pode fundir.', 'painel:oleo'),
        VF('Luz vermelha pede para parar assim que for seguro.', true, 'Vermelha é urgente.'),
        T('Temperatura', 'O motor está **quente demais**. Pare, desligue e espere. **Nunca abra** o radiador quente.', 'painel:temperatura'),
        QUAL('Qual avisa que o motor está quente demais?', ['painel:oleo', 'painel:temperatura', 'painel:bateria'], 'painel:temperatura', 'É o termômetro sobre a água.'),
        T('Bateria', 'A bateria **não está carregando**. O carro pode apagar.', 'painel:bateria'),
        T('Freio', 'Freio de mão puxado ou **pouco fluido**. Se soltou o freio de mão e ela continua, pare.', 'painel:freio'),
        P('Soltei o freio de mão, e esta luz não apagou. O que faço?', 'Paro e chamo um mecânico', ['Sigo com cuidado', 'Puxo o freio de mão de novo', 'Espero ela apagar'], 'Pode faltar fluido, e o freio pode falhar.', 'painel:freio'),
        T('Injeção', 'Amarela, em forma de motor: falha na **injeção eletrônica**. Leve à oficina.', 'painel:motor'),
        LIGA('Ligue a luz', [['fig:painel:oleo', 'Óleo'], ['fig:painel:freio', 'Freio'], ['fig:painel:bateria', 'Bateria'], ['fig:painel:abs', 'Freio ABS']], 'As luzes acendem ao ligar o carro e devem apagar em seguida.'),
        P('A luz do airbag não apaga depois da partida. O que é?', 'Uma falha no sistema', ['Airbag cheio demais', 'Cinto solto', 'Aviso normal'], 'Ele pode não funcionar em uma batida. Leve à oficina.', 'painel:airbag'),
        VF('Luz vermelha do óleo acesa: posso rodar até o posto mais próximo.', false, 'Pare e desligue. Poucos quilômetros podem destruir o motor.', 'painel:oleo'),
      ]),
      licao('sistemas', 'Como o carro funciona', 5, [
        T('O motor', 'Queima combustível e **gera a força** que move o carro.'),
        T('Transmissão', 'Leva a força do motor **até as rodas**. Nela estão a embreagem e o câmbio.'),
        P('Qual peça faz parte da transmissão?', 'Câmbio', ['Radiador', 'Farol', 'Escapamento'], 'Ele leva a força do motor às rodas, na marcha certa.'),
        T('Lubrificação e arrefecimento', 'O **óleo** reduz o atrito. O **líquido do radiador** tira o calor. Sem um deles, o motor para.'),
        LIGA('Para que serve?', [['Óleo', 'Reduz o atrito'], ['Líquido do radiador', 'Controla o calor'], ['Embreagem', 'Liga o motor ao câmbio']], 'Verifique os dois níveis com o motor frio.'),
        T('Suspensão', 'Molas e **amortecedores** absorvem os buracos e mantêm o pneu no chão.'),
        T('Direção e freios', 'A direção **aponta** as rodas. Os freios **param**. São os dois que mais salvam vidas.'),
        P('O carro balança muito depois de cada buraco. O que está gasto?', 'Amortecedor', ['Bateria', 'Radiador', 'Filtro de óleo'], 'Ele controla o movimento das molas.'),
        T('Sistema elétrico', 'A **bateria** dá a partida. O **alternador** carrega a bateria com o motor ligado.'),
        LIGA('Ligue a peça ao sistema', [['Amortecedor', 'Suspensão'], ['Pastilha', 'Freios'], ['Radiador', 'Arrefecimento'], ['Alternador', 'Elétrico']], 'Cada sistema tem uma função só.'),
        P('O que o alternador faz?', 'Carrega a bateria', ['Esfria o motor', 'Muda as marchas', 'Filtra o ar'], 'Por isso a luz da bateria pode ser defeito dele.'),
      ]),
      licao('manutencao', 'Manutenção', 5, [
        T('Pneus', 'Calibre **toda semana**, com os pneus **frios**, na pressão do manual. O estepe também.'),
        T('Sulco mínimo: 1,6 mm', 'Abaixo disso, o pneu está **careca**: escorrega na chuva e dá multa.'),
        ESCREVE('Qual é a profundidade mínima do sulco, em milímetros?', ['1,6', '1.6', '1,6 mm'], 'Um vírgula seis milímetro. O próprio pneu tem marcas que mostram o limite.'),
        T('Puxa ou treme?', 'Carro **puxando** para um lado: alinhamento.\n\nVolante **tremendo**: balanceamento.'),
        LIGA('Qual é o serviço?', [['Puxa para um lado', 'Alinhamento'], ['Volante treme', 'Balanceamento'], ['Pneus gastos por igual', 'Rodízio em dia']], 'Puxou, alinha. Tremeu, balanceia.'),
        T('Freios', 'Barulho, pedal baixo ou carro que puxa ao frear: **oficina já**. Fluido baixo pode ser vazamento.'),
        T('Antes de viajar', 'Óleo, água, freios, pneus, luzes, limpadores e **estepe**.'),
        VF('Se o pedal do freio está baixo, posso viajar e ver isso na volta.', false, 'Freio não espera. Vá ao mecânico antes.'),
        T('O que precisa ter no carro', 'Cintos, espelhos, luzes, buzina, **triângulo, macaco, chave de roda e estepe**.', 'triangulo'),
        P('Qual destes é equipamento obrigatório?', 'Triângulo', ['Capa de banco', 'Câmera de ré', 'Som'], 'Sem ele, você não consegue sinalizar.'),
        VF('Recall é um reparo de fábrica, e o dono paga por ele.', false, 'É de graça. Ignorar pode impedir o licenciamento.'),
      ]),
    ] },
  ],
}
