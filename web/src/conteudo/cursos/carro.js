// Curso 6: o veículo. Luzes do painel, sistemas e manutenção.
import { AULA, RESUMO, P, VF, QUAL, LIGA, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'carro', titulo: 'O carro', sub: 'Luzes do painel, peças e manutenção.', guia: 'raul', fala: 'Quarenta anos de oficina. O carro avisa antes de quebrar.', cor: '#C2A0FF',
  unidades: [
    { titulo: 'Conheça a máquina', sub: 'O básico, sem sujar as mãos.', licoes: [
      licao('painel', 'As luzes do painel', 7, [
        AULA('O que a cor da luz quer dizer', `
Ao girar a chave, várias luzes acendem juntas. É um **teste**: o carro mostra que as lâmpadas funcionam. Em poucos segundos, com o motor ligado, elas devem apagar. A que continua acesa está avisando de um problema.

| Cor | O que fazer |
|---|---|
| Vermelha | pare assim que for seguro |
| Amarela | siga com cuidado e verifique logo |
| Verde ou azul | só informa que algo está ligado |

> Por quê: o vermelho é usado para o que pode destruir o motor ou deixar você sem freio em poucos minutos. O amarelo indica uma falha que permite rodar até a oficina.

> Exemplo: a luz azul do farol alto acesa não é defeito. Ela lembra que o alto está ligado e que você pode estar cegando os outros.

"Parar assim que for seguro" não é frear no meio da pista. Dê seta, vá para a direita, encoste em lugar seguro, ligue o pisca-alerta e só então desligue o motor.
`),
        VF('Luz vermelha pede para parar assim que for seguro.', true, 'Vermelha é urgente.'),
        AULA('As vermelhas que param o carro', `
## Pressão do óleo
[[painel:oleo|Óleo]]
O óleo forma uma película entre as peças do motor. Sem pressão, metal raspa em metal e o motor **funde** em pouco tempo. Desligue na hora. Não tente chegar ao próximo posto.

## Temperatura
[[painel:temperatura|Temperatura]]
O motor passou da temperatura normal. Pare, desligue e espere esfriar.

> Cuidado: **nunca abra a tampa** do reservatório com o motor quente. O líquido está sob pressão e pode espirrar fervendo no seu rosto.

## Bateria
[[painel:bateria|Bateria]]
Ela não está recebendo carga. O carro ainda anda, usando o que resta, mas pode apagar com faróis e tudo. O defeito costuma ser no **alternador** ou na correia dele.
`),
        QUAL('Qual avisa que o motor está quente demais?', ['painel:oleo', 'painel:temperatura', 'painel:bateria'], 'painel:temperatura', 'É o termômetro sobre a água.'),
        P('A luz da temperatura acendeu e sai vapor do capô. Qual é o maior erro?', 'Abrir o reservatório na hora', ['Desligar o motor', 'Encostar em lugar seguro', 'Esperar esfriar'], 'O líquido quente sob pressão causa queimaduras graves.', 'painel:temperatura'),
        AULA('Freio, airbag e injeção', `
## Freio
[[painel:freio|Freio]] [[painel:abs|ABS]]
A luz vermelha tem dois motivos: o **freio de estacionamento** está puxado ou o **fluido** está baixo. Solte a alavanca. Se a luz continuar, não siga viagem: fluido baixo pode ser vazamento, e o pedal pode afundar sem frear.

A do **ABS** é amarela. O freio comum continua funcionando, mas as rodas podem travar numa freada forte. Aumente a distância e leve à oficina.

## Airbag
[[painel:airbag|Airbag]]
Se ela não apaga, o sistema está com falha e a bolsa pode não abrir numa batida.

## Injeção
[[painel:motor|Injeção eletrônica]]
Amarela, em forma de motor. A mistura de ar e combustível está errada: o carro gasta mais, polui mais e pode falhar. Dá para rodar até a oficina, sem deixar para o mês que vem.
`),
        P('Soltei o freio de mão, e esta luz não apagou. O que faço?', 'Paro e chamo um mecânico', ['Sigo com cuidado', 'Puxo o freio de mão de novo', 'Espero ela apagar'], 'Pode faltar fluido, e o freio pode falhar.', 'painel:freio'),
        LIGA('Ligue a luz', [['fig:painel:oleo', 'Óleo'], ['fig:painel:freio', 'Freio'], ['fig:painel:bateria', 'Bateria'], ['fig:painel:abs', 'Freio ABS']], 'As luzes acendem ao ligar o carro e devem apagar em seguida.'),
        P('A luz do airbag não apaga depois da partida. O que é?', 'Uma falha no sistema', ['Airbag cheio demais', 'Cinto solto', 'Aviso normal'], 'Ele pode não funcionar em uma batida. Leve à oficina.', 'painel:airbag'),
        VF('Luz vermelha do óleo acesa: posso rodar até o posto mais próximo.', false, 'Pare e desligue. Poucos quilômetros podem destruir o motor.', 'painel:oleo'),
        RESUMO(['Vermelha: pare com segurança. Amarela: verifique logo. Verde e azul: só informam.', 'Luz do óleo: desligue já, nem até o posto.', 'Motor quente: não abra o reservatório.', 'Luz do freio que não apaga: não siga viagem.']),
      ]),
      licao('sistemas', 'Como o carro funciona', 7, [
        AULA('Do motor até as rodas', `
Você não precisa consertar o carro, mas entender o caminho da força ajuda a perceber quando algo vai mal.

## 1. O motor gera a força
Ele queima a mistura de **ar e combustível** dentro dos cilindros. Cada queima empurra um pistão, e esse vai e vem vira um movimento de giro.

## 2. A transmissão leva a força às rodas
- **Embreagem:** liga e desliga o motor do câmbio, para você trocar de marcha.
- **Câmbio:** escolhe entre força e velocidade. Marcha baixa tem força, para sair e subir. Marcha alta tem velocidade, com menos esforço do motor.
- **Eixos e diferencial:** entregam o movimento às rodas.

> Exemplo: numa subida, em quinta marcha, o carro perde força e treme. Você reduz para terceira e ele volta a subir. A marcha baixa multiplica a força.

> Cuidado: dirigir com o pé apoiado na embreagem gasta a peça sem você perceber. Pise só para trocar de marcha.
`),
        P('Qual peça faz parte da transmissão?', 'Câmbio', ['Radiador', 'Farol', 'Escapamento'], 'Ele leva a força do motor às rodas, na marcha certa.'),
        VF('Para subir uma ladeira forte, uso marcha baixa.', true, 'A marcha baixa dá mais força. A alta serve para andar rápido em piso plano.'),
        AULA('O que mantém o motor vivo', `
## Lubrificação
O **óleo** circula entre as peças, reduz o atrito e leva a sujeira até o filtro. Com o tempo ele perde a qualidade, e por isso tem prazo de troca no manual.

## Arrefecimento
A queima gera muito calor. O **líquido de arrefecimento** passa pelo motor, recolhe o calor e o solta no **radiador**. Use o aditivo indicado: só água causa ferrugem e ferve antes.

## Sistema elétrico
A **bateria** guarda energia para dar a partida. Depois que o motor liga, o **alternador** assume: alimenta faróis e painel e recarrega a bateria.

> Exemplo: o carro não pega de manhã, você faz uma ligação com outra bateria e ele funciona. No dia seguinte, a mesma coisa. Pode ser a bateria no fim da vida ou o alternador, que não recarrega.

> Cuidado: verifique óleo e líquido com o motor **frio** e o carro em lugar plano. Quente, o nível engana e o reservatório pode queimar você.
`),
        LIGA('Para que serve?', [['Óleo', 'Reduz o atrito'], ['Líquido do radiador', 'Controla o calor'], ['Embreagem', 'Liga o motor ao câmbio']], 'Verifique os dois níveis com o motor frio.'),
        AULA('O que segura e dirige o carro', `
## Suspensão
As **molas** absorvem os buracos e os **amortecedores** controlam as molas, para o carro não ficar pulando. O objetivo principal não é o conforto, é manter o **pneu em contato com o chão**. Amortecedor gasto aumenta a distância de frenagem e deixa o carro solto na curva.

## Direção
Transmite o giro do volante às rodas da frente. Volante com folga, duro ou que puxa para um lado pede oficina.

## Freios
Você pisa, o **fluido** transmite a pressão e as **pastilhas** apertam os discos. Em muitos carros, as rodas de trás usam **lonas e tambores**.

- **Freio de serviço:** o pedal.
- **Freio de estacionamento:** a alavanca ou o botão. Segura o carro parado.

> Por quê: o fluido absorve umidade com o tempo e ferve mais fácil. Fervendo, cria bolhas e o pedal afunda. Por isso ele também tem prazo de troca.
`),
        P('O carro balança muito depois de cada buraco. O que está gasto?', 'Amortecedor', ['Bateria', 'Radiador', 'Filtro de óleo'], 'Ele controla o movimento das molas.'),
        LIGA('Ligue a peça ao sistema', [['Amortecedor', 'Suspensão'], ['Pastilha', 'Freios'], ['Radiador', 'Arrefecimento'], ['Alternador', 'Elétrico']], 'Cada sistema tem uma função só.'),
        P('O que o alternador faz?', 'Carrega a bateria', ['Esfria o motor', 'Muda as marchas', 'Filtra o ar'], 'Por isso a luz da bateria pode ser defeito dele.'),
        P('O amortecedor gasto é perigoso principalmente porque:', 'o pneu perde contato com o chão', ['o carro gasta mais óleo', 'a bateria descarrega', 'o farol fica mais fraco'], 'Sem contato firme com o chão, o carro demora mais para parar e escorrega na curva.'),
        RESUMO(['Motor gera a força, transmissão leva às rodas.', 'Marcha baixa é força. Marcha alta é velocidade.', 'Óleo reduz atrito, líquido tira calor, alternador recarrega a bateria.', 'Suspensão existe para manter o pneu no chão.']),
      ]),
      licao('manutencao', 'Manutenção', 7, [
        AULA('Pneus: o único contato com o chão', `
Cada pneu toca o asfalto numa área parecida com a palma da mão. Tudo o que você pede ao carro, frear, virar e acelerar, passa por ali.

## Pressão
Calibre **toda semana**, com os pneus **frios**, na medida do manual. Inclua o estepe.

- **Murcho:** gasta nas bordas, esquenta, consome mais combustível e pode estourar.
- **Cheio demais:** gasta no centro e agarra menos.

## Sulco
[[A-28|Sem sulco, escorrega]]
Os sulcos jogam a água para fora. O mínimo é **1,6 mm**. Entre os sulcos há pequenas marcas de borracha: quando o pneu gasta até elas, está **careca** e precisa ser trocado.

> Por quê: sem sulco, a água não tem por onde sair e o carro flutua sobre ela. Rodar com pneu careca é infração **grave**, e o veículo fica retido até resolver.

## Alinhamento, balanceamento e rodízio
- **Puxa para um lado:** alinhamento.
- **Volante treme** em certa velocidade: balanceamento.
- **Rodízio:** trocar os pneus de posição, para gastarem por igual.
`),
        ESCREVE('Qual é a profundidade mínima do sulco, em milímetros?', ['1,6', '1.6', '1,6 mm'], 'Um vírgula seis milímetro. O próprio pneu tem marcas que mostram o limite.'),
        LIGA('Qual é o serviço?', [['Puxa para um lado', 'Alinhamento'], ['Volante treme', 'Balanceamento'], ['Pneus gastos por igual', 'Rodízio em dia']], 'Puxou, alinha. Tremeu, balanceia.'),
        P('O pneu está mais gasto nas duas bordas do que no centro. O que pode ter causado?', 'Rodar com pouca pressão', ['Rodar com pressão demais', 'Falta de óleo', 'Farol desregulado'], 'Murcho, o pneu se apoia nas bordas. Cheio demais, gasta no centro.'),
        AULA('Revisão antes de viajar', `
Muita gente só descobre o defeito na estrada, longe de tudo. Uma olhada de dez minutos evita a maior parte:

- **óleo e líquido do radiador:** nível, com o motor frio
- **fluido de freio:** entre o mínimo e o máximo
- **pneus:** pressão, sulco, cortes e bolhas, com o estepe
- **luzes:** faróis, lanternas, freio e setas. Peça ajuda para ver a do freio
- **limpadores:** a borracha seca risca e não limpa
- **água do lavador**

## Sinais de alerta nos freios
Barulho de metal, pedal baixo ou macio, carro que puxa ao frear ou nível do fluido caindo. Qualquer um deles pede **oficina antes de rodar**.

> Exemplo: o pedal ficou baixo na véspera da viagem. "Vejo na volta" é a decisão errada: na descida da serra, você vai precisar dele muitas vezes seguidas.
`),
        VF('Se o pedal do freio está baixo, posso viajar e ver isso na volta.', false, 'Freio não espera. Vá ao mecânico antes.'),
        AULA('Equipamentos e recall', `
[[triangulo|Triângulo]]
Alguns itens são **obrigatórios**: cintos, espelhos retrovisores, limpador e lavador de para-brisa, faróis, lanternas, luz de freio, setas, buzina, velocímetro, freios, pneus em bom estado, **triângulo**, **macaco**, **chave de roda** e **estepe**, com as exceções de carros que saem de fábrica sem ele.

Faltar um deles, ou ele não funcionar, é infração **grave**, e o veículo fica retido até resolver.

## Recall
Quando a fábrica descobre um defeito que pode ferir alguém, ela chama os donos para um reparo **gratuito**. Se você não atender em **um ano**, isso passa a constar no documento, e o próximo licenciamento só sai com o reparo feito.

> Por quê: não é propaganda da concessionária. São casos como airbag que pode lançar estilhaços ou freio que pode falhar.

> Cuidado: comprou um carro usado? Consulte se há recall pendente. O antigo dono pode ter ignorado.
`),
        P('Qual destes é equipamento obrigatório?', 'Triângulo', ['Capa de banco', 'Câmera de ré', 'Som'], 'Sem ele, você não consegue sinalizar.'),
        VF('Recall é um reparo de fábrica, e o dono paga por ele.', false, 'É de graça. Ignorar pode impedir o licenciamento.'),
        RESUMO(['Calibre toda semana, com o pneu frio, e não esqueça o estepe.', 'Sulco mínimo de 1,6 mm. Careca é infração grave.', 'Puxa: alinhamento. Treme: balanceamento.', 'Freio estranho: oficina antes de rodar.', 'Recall é gratuito e, depois de um ano, trava o licenciamento.']),
      ]),
    ] },
  ],
}
