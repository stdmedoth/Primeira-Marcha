// Curso 1: placas, faixas, semáforo e gestos. Conferido com o CTB (arts. 80 a 90 e Anexo II).
import { AULA, RESUMO, P, VF, QUAL, LIGA, ORDEM, licao } from '../atalhos.js'
export default {
  id: 'sinais', titulo: 'Placas e sinais', sub: 'Leia a rua: placas, faixas, semáforo e gestos.', guia: 'nina', fala: 'Eu cuido do trânsito na rua. Vou te ensinar a ler cada placa.', cor: '#FF7A5C',
  unidades: [
    { titulo: 'A lógica dos sinais', sub: 'Com cor e forma, você já acerta muita coisa.', licoes: [
      licao('cores', 'Cores e formas', 7, [
        AULA('Por que as placas têm cor e forma', `
Dirigindo a 60 km/h, você anda quase 17 metros por segundo. Não dá tempo de ler cada placa com calma. Por isso a cor e a forma já contam metade da mensagem, antes mesmo de você enxergar o desenho.

## Vermelho e branco: regulamentação
[[R-7|Regra: proibido ultrapassar]] [[R-26|Regra: siga em frente]]
São as placas que dão **ordens**. Dizem o que é proibido, obrigatório ou limitado naquele trecho. O padrão é redonda, fundo branco e borda vermelha. Quem desobedece comete **infração**, com multa e pontos.

## Amarelo e preto: advertência
[[A-18|Aviso: lombada]] [[A-2b|Aviso: curva à direita]]
São as placas que **avisam** de algo adiante: uma curva, uma lombada, uma escola. O padrão é um quadrado apoiado na ponta, como um losango. Elas não proíbem nada sozinhas. O que pedem é que você **reduza e se prepare** antes de chegar.

> Por quê: a de regulamentação vale para onde você está. A de advertência fica antes do perigo, para dar tempo de reagir.

> Exemplo: você vê um losango amarelo com uma curva. Ninguém vai multar você por causa dessa placa. Mas, se entrar na curva sem reduzir, pode sair da pista.
`),
        VF('A placa redonda de borda vermelha é só uma recomendação.', false, 'Ela é uma ordem. Quem desobedece comete infração.'),
        QUAL('Qual destas é um aviso?', ['R-4a', 'A-2b', 'R-26'], 'A-2b', 'Losango amarelo avisa. As redondas dão ordens.'),
        AULA('As cores que orientam', `
As placas de **indicação** não mandam nem alertam: elas ajudam você a se localizar. Cada cor cuida de um assunto.

| Cor | Assunto |
|---|---|
| Verde | direções, cidades e distâncias |
| Azul | serviços: posto, hospital, hotel |
| Marrom | turismo: praia, museu, cachoeira |

[[destino|Direção]] [[S-4|Serviço]] [[TNA-05|Turismo]]

## Laranja: obras
[[obra|Obra na pista]]
O laranja indica sinalização **temporária**: obra, desvio ou emergência. Pode aparecer com qualquer função, inclusive avisar de um perigo. Enquanto está ali, ela vale como as outras e merece atenção dobrada, porque há gente trabalhando na pista e o caminho habitual mudou.

> Na prova: é comum perguntarem a função pela cor. Vermelho manda, amarelo avisa, verde orienta, azul mostra serviço, marrom mostra passeio e laranja mostra obra.
`),
        LIGA('Ligue a placa ao assunto', [['fig:destino', 'Caminho a seguir'], ['fig:S-4', 'Serviço na via'], ['fig:TNA-05', 'Turismo'], ['fig:obra', 'Obra na pista']], 'Verde orienta, azul é serviço, marrom é turismo e laranja é obra.'),
        P('Uma placa laranja diz para desviar por outra rua. Ela vale?', 'Sim, enquanto a obra durar', ['Não, é só provisória', 'Só para caminhões', 'Só se houver agente'], 'Temporária não quer dizer opcional. O caminho normal pode estar interrompido.'),
        AULA('As duas placas de forma única', `
[[R-1|Parada obrigatória]] [[R-2|Dê a preferência]]
Quase toda placa de regulamentação é redonda. Duas fogem do padrão de propósito:

- **Parada obrigatória:** oito lados, toda vermelha.
- **Dê a preferência:** triângulo com a ponta para baixo.

Nenhuma outra placa tem essas formas.

> Por quê: elas ficam em cruzamentos, onde o erro costuma terminar em batida. Com forma própria, você as reconhece de longe, sujas, cobertas por folhas ou até **por trás**.

Isso ajuda de um jeito que pouca gente percebe. Num cruzamento, ao ver por trás uma placa de oito lados na outra rua, você descobre que **quem vem de lá tem de parar**. Mesmo assim, passe com cuidado: o outro motorista pode errar.
`),
        P('Você vê, por trás, uma placa de oito lados. Que placa é?', 'Parada obrigatória', ['Dê a preferência', 'Sentido proibido', 'Área escolar'], 'Só a PARE tem oito lados.'),
        P('Qual cor indica obra na pista?', 'Laranja', ['Azul', 'Marrom', 'Verde'], 'Laranja é sinalização temporária: obra, desvio, emergência.'),
        RESUMO(['Vermelho e branco manda. Amarelo e preto avisa.', 'Desobedecer a uma placa de regulamentação é infração.', 'Verde orienta, azul é serviço, marrom é turismo, laranja é obra.', 'PARE tem oito lados. Dê a preferência é um triângulo de ponta para baixo.']),
      ]),
      licao('ordem-sinais', 'Quem manda mais', 6, [
        AULA('Quando um sinal contradiz o outro', `
Numa mesma esquina podem existir uma placa, um semáforo, uma faixa pintada e um agente. Em geral todos dizem a mesma coisa. Quando discordam, a lei define **quem manda mais**.

## 1º lugar: o agente de trânsito
[[agente:todos|O agente manda parar]]
A ordem do agente vale mais que o semáforo, as placas e as regras gerais.

> Por quê: o semáforo repete um programa. O agente está vendo o que acontece agora: um acidente logo à frente, uma ambulância chegando, um sinal com defeito.

> Exemplo: o sinal está verde e o agente ergue o braço. Você para. Se ele mandar seguir no vermelho, você segue, com cuidado, e não comete infração por isso.

Desobedecer ao agente é infração **grave**.
`),
        P('Sinal verde, mas o agente manda parar. E agora?', 'Paro', ['Sigo, o sinal está verde', 'Sigo devagar', 'Buzino para ele sair'], 'A ordem do agente vale mais que o semáforo.', 'agente:todos'),
        VF('O agente manda seguir com o semáforo vermelho. Devo obedecer ao agente.', true, 'A ordem dele prevalece sobre o semáforo, para parar e também para seguir.'),
        AULA('Semáforo, placas e regras gerais', `
## 2º lugar: o semáforo
Sem agente, o semáforo vale mais que a placa. Muitos cruzamentos têm os dois, e isso não é erro de quem instalou.

> Exemplo: há um semáforo e, no mesmo poste, uma placa PARE. Com sinal verde, você **não precisa parar** por causa da placa. Se faltar energia e o semáforo apagar, a placa volta a valer.

## 3º lugar: placas e marcas no chão
Sem agente e sem semáforo funcionando, obedeça às placas e às marcas da pista.

## Por último: as regras gerais
Se não há sinal nenhum, valem as normas de circulação do Código. A mais lembrada é a do cruzamento sem sinalização, em que passa quem vem pela **direita**. Você vai estudar isso em Circulação.

> Cuidado: a placa manda mais que a regra geral. Quem vem pela direita, mas tem uma placa PARE, deve parar e dar a vez.
`),
        VF('Com sinal verde, preciso parar na placa PARE do mesmo cruzamento.', false, 'O semáforo vale mais que a placa. Ela volta a valer se ele estiver apagado.'),
        ORDEM('Do que manda mais ao que manda menos', ['Agente', 'Semáforo', 'Placa', 'Regra geral'], 'Agente, semáforo, placas e, por fim, as regras gerais.'),
        P('Semáforo apagado, sem agente e sem placa. O que vale?', 'As regras gerais de preferência', ['Quem buzinar primeiro', 'O maior veículo passa', 'Ninguém pode passar'], 'Sem nenhum sinal, sobram as regras gerais.'),
        P('Você vem pela esquerda, e quem vem pela direita tem uma placa PARE. Quem passa?', 'Você, porque a placa vale mais', ['Ele, porque vem da direita', 'Quem chegar primeiro', 'O veículo maior'], 'A regra da direita só decide quando não há sinalização.'),
        RESUMO(['Ordem: agente, semáforo, placas e marcas, regras gerais.', 'O agente pode mandar parar no verde e seguir no vermelho.', 'Semáforo apagado: a placa volta a valer.', 'A regra da direita é a última a ser usada.']),
      ]),
    ] },
    { titulo: 'Placas que mandam', sub: 'Redondas, de borda vermelha: obedeça.', licoes: [
      licao('reg-parada', 'Parar e estacionar', 6, [
        AULA('PARE e Dê a preferência', `
As duas ficam em cruzamentos e as duas dizem que a vez é do outro. O que muda é o que você faz com o carro.

## Parada obrigatória
[[R-1|Pare sempre]]
Você **para por completo**, com as rodas imóveis, antes da linha de retenção. Olha os dois lados e só segue quando estiver livre. Vale mesmo de madrugada, mesmo sem ninguém à vista.

> Por quê: essa placa é usada onde a visão é ruim ou o cruzamento é perigoso. Quem só reduz decide com o carro andando e pode deixar de ver uma moto ou um pedestre.

Não parar é infração **gravíssima**, a mesma do sinal vermelho.

## Dê a preferência
[[R-2|Ceda a vez]]
Você **reduz** e deixa passar quem está na outra via. Se vier alguém, para. Se não vier, segue sem parar.

> Exemplo: na entrada de uma rotatória, com essa placa, você chega devagar. Se o círculo está livre, entra. Se vem um carro girando, espera.
`),
        VF('Se a rua está vazia, posso só reduzir na placa PARE.', false, 'A parada é total, sempre. Não parar é infração gravíssima.'),
        QUAL('Em qual delas você só para se vier alguém?', ['R-1', 'R-2', 'R-6c'], 'R-2', 'A de dar a preferência pede para ceder. Se não vem ninguém, siga com cuidado.'),
        P('O que muda entre as duas placas de cruzamento?', 'Na PARE, a parada é obrigatória sempre', ['Na PARE, você só reduz', 'As duas exigem parada total', 'Só a PARE dá a vez ao outro'], 'Nas duas a vez é do outro. Só na PARE você precisa imobilizar o carro mesmo com a via livre.'),
        AULA('As placas com a letra E', `
Para entender essas placas, você precisa de duas palavras que a lei separa:

- **Parar:** ficar imóvel só pelo tempo de alguém subir ou descer.
- **Estacionar:** ficar imóvel por mais tempo que isso, mesmo com o motorista ao volante.

## Conte os riscos
[[R-6b|Nenhum risco]] [[R-6a|Um risco]] [[R-6c|Dois riscos]]

| Riscos | Estacionar | Parar |
|---|---|---|
| Nenhum | pode, como a placa informa | pode |
| Um | proibido | pode |
| Dois | proibido | proibido |

A placa sem risco costuma trazer condições escritas embaixo: horário, tipo de veículo, tempo máximo, cartão. Fora dessas condições, estacionar ali é infração.

> Exemplo: placa com um risco em frente a uma escola. Você encosta, a criança desce e você sai: certo. Se desligar o carro e esperar o fim da aula, estacionou: errado, mesmo sem sair do volante.

> Cuidado: o **pisca-alerta não autoriza nada**. Onde há dois riscos, "só um minutinho" com o alerta ligado continua sendo infração.

Descarregar mercadoria também conta como **estacionar**. A parada rápida serve para pessoas.
`),
        P('Nesta placa, posso parar para um passageiro descer?', 'Sim, se for rápido', ['Não, nunca', 'Só à noite', 'Só com pisca-alerta'], 'Um risco proíbe estacionar. A parada rápida para embarque e desembarque continua permitida.', 'R-6a'),
        QUAL('Qual proíbe até parar?', ['R-6a', 'R-6b', 'R-6c'], 'R-6c', 'Dois riscos proíbem as duas coisas.'),
        VF('O pisca-alerta ligado me autoriza a parar onde há dois riscos.', false, 'O pisca-alerta não muda a regra da placa.', 'R-6c'),
        P('Placa com um risco. O caminhão encosta para descarregar caixas. Pode?', 'Não, carga conta como estacionar', ['Sim, se for rápido', 'Sim, com pisca-alerta', 'Sim, se o motorista ficar nele'], 'A lei trata carga e descarga como estacionamento.', 'R-6a'),
        RESUMO(['PARE: parada total, sempre. Dê a preferência: pare só se vier alguém.', 'Parar é o tempo de subir ou descer. Passou disso, é estacionar.', 'Um risco proíbe estacionar. Dois riscos proíbem até parar.', 'Pisca-alerta não libera nada. Carga e descarga é estacionamento.']),
      ]),
      licao('reg-virar', 'Virar, voltar e ultrapassar', 7, [
        AULA('Setas: proibido ou obrigatório', `
Nas placas de regulamentação com seta, uma única pergunta resolve quase tudo: **tem risco vermelho?**

- **Com risco:** aquele movimento é **proibido**. Os outros continuam liberados.
- **Sem risco:** aquele movimento é **obrigatório**. Os outros estão proibidos.

[[R-4a|Proibido virar à esquerda]] [[R-25a|Vire à esquerda]]

> Exemplo: na primeira placa, você pode seguir reto ou virar à direita. Na segunda, só pode virar à esquerda. Seguir reto ali é infração, ainda que a rua esteja livre.

## Duas setas na mesma placa
[[R-25d|Em frente ou à direita]]
Quando há duas setas sem risco, você escolhe entre as duas. O que não foi desenhado não pode.

> Por quê: a engenharia de trânsito usa essas placas onde uma conversão atravessaria o fluxo contrário, travaria a via ou levaria a uma contramão.
`),
        QUAL('Qual proíbe virar à esquerda?', ['R-4a', 'R-25a', 'R-4b'], 'R-4a', 'Seta para a esquerda com risco: proibido.'),
        P('O que esta placa permite?', 'Ir em frente ou à direita', ['Só ir em frente', 'Só virar à direita', 'Ir em frente ou à esquerda'], 'As duas setas mostram os dois caminhos permitidos.', 'R-25d'),
        AULA('Não entrar, não retornar', `
## Sentido proibido
[[R-3|Não entre]]
A seta para cima com risco diz que você **não pode seguir por ali**. Quase sempre é uma rua de mão única que vem na sua direção. Entrar nela é andar na contramão, uma das situações mais perigosas do trânsito: a batida é de frente. Em via de mão única, a infração é **gravíssima**.

## Proibido retornar
[[R-5a|Proibido retornar]]
A seta em U é o retorno, a manobra de voltar pelo sentido contrário. Fazer retorno onde é proibido é infração **gravíssima**.

> Cuidado: se é proibido virar à esquerda, também não dá para retornar pela esquerda, porque o retorno começa com essa mesma virada. O contrário não vale: a placa que proíbe **só o retorno** ainda deixa você virar à esquerda e seguir pela outra rua.

## Rotatória
[[R-33|Circule por aqui]]
As setas em círculo mostram o sentido obrigatório de giro. No Brasil, você contorna a ilha com ela à sua **esquerda**. Encurtar o caminho pelo lado errado é contramão.
`),
        LIGA('Ligue cada placa', [['fig:R-3', 'Não entre'], ['fig:R-26', 'Só em frente'], ['fig:R-5a', 'Não retorne']], 'A curva em forma de U é o retorno, a volta para o sentido contrário.'),
        VF('A placa proíbe apenas o retorno à esquerda. Posso virar à esquerda e seguir pela outra rua.', true, 'Ela só proíbe voltar pelo sentido contrário.', 'R-5a'),
        AULA('Ultrapassar e mudar de faixa', `
[[R-7|Proibido ultrapassar]] [[R-8a|Proibido mudar de faixa]]
As duas são confundidas com frequência, então separe pelo desenho:

- **Dois carros lado a lado, com risco:** não ultrapasse. Fique atrás até o trecho acabar.
- **Seta que troca de lado, com risco:** não mude de faixa naquele sentido.

**Ultrapassar** é sair de trás de um veículo, passar por ele e voltar para a faixa de origem. **Mudar de faixa** é só trocar de lugar na pista.

> Por quê: proíbe-se ultrapassar onde você não vê quem vem de frente ou onde falta espaço para voltar. Proíbe-se mudar de faixa onde as trocas causam batidas laterais, como em túneis e perto de acessos.

A proibição de ultrapassar vale mesmo que o da frente esteja muito devagar e mesmo que a pista pareça vazia. Ultrapassar pela contramão em local proibido é gravíssima, com multa multiplicada por **5**.
`),
        QUAL('Qual proíbe ultrapassar?', ['R-8a', 'R-7', 'R-28'], 'R-7', 'São os dois carros. A seta que troca de lado fala de mudar de faixa.'),
        VF('Onde é proibido virar à esquerda, também não posso retornar pela esquerda.', true, 'O retorno começa com a virada à esquerda. Siga até um lugar permitido.'),
        RESUMO(['Seta com risco: proibido. Sem risco: obrigatório.', 'Proibido virar à esquerda também impede retornar à esquerda.', 'Dois carros com risco: não ultrapasse. Seta que troca de lado com risco: não mude de faixa.', 'Contramão em via de mão única é gravíssima.']),
      ]),
      licao('reg-limites', 'Limites e proibições', 6, [
        AULA('Velocidade: o número é o teto', `
[[vel:80|Máximo de 80 km/h]]
A placa mostra a velocidade **máxima** do trecho, medida em condições boas: pista seca, dia claro, trânsito tranquilo. Ela não é uma meta.

A lei manda você ajustar a velocidade às condições **da via, do veículo, da carga, do clima e do trânsito**. Com chuva forte, 80 pode ser rápido demais num trecho em que a placa permite 80.

> Exemplo: a placa marca 60, mas há crianças saindo da escola. Passar a 60 é infração, mesmo dentro do limite: deixar de reduzir perto de escolas é gravíssima.

## Até onde a placa vale
O limite vale a partir da placa e segue valendo até outra placa mudar o número ou até você entrar em outra via.
`),
        VF('A placa de 80 km/h me obriga a andar a 80.', false, 'Oitenta é o máximo, não a meta.', 'vel:80'),
        AULA('Peso e medidas', `
Essas placas falam principalmente com caminhões, ônibus e veículos carregados. O segredo é olhar **onde estão as setinhas**.

[[R-14|Peso]] [[R-15|Altura]]
[[R-16|Largura]] [[R-18|Comprimento]]

- **Letra t:** toneladas, o peso total com a carga.
- **Setas em cima e embaixo:** altura.
- **Setas dos dois lados:** largura.
- **Caminhão com a medida embaixo:** comprimento.

> Por quê: a altura protege viadutos, túneis e fios. O peso protege pontes, que têm um limite de carga. Ultrapassar esses limites pode prender o veículo ou derrubar a estrutura.

> Cuidado: vale a medida **com a carga**. Um carro de passeio com bicicletas ou uma escada no teto também fica mais alto.
`),
        LIGA('Que medida cada uma limita?', [['fig:R-14', 'Peso'], ['fig:R-15', 'Altura'], ['fig:R-16', 'Largura'], ['fig:R-18', 'Comprimento']], 'A letra t é de tonelada. A posição das setas mostra a medida.'),
        P('Seu caminhão tem 3,40 m de altura. O que você faz?', 'Procuro outro caminho', ['Passo devagar', 'Passo pelo centro', 'Esvazio os pneus'], 'O limite é 3,0 m. Um veículo mais alto não passa.', 'R-15'),
        P('Seu carro tem 1,50 m de altura e leva uma carga de 1,80 m no teto. Passa sob esta placa?', 'Não, o total é 3,30 m', ['Sim, o carro tem 1,50 m', 'Sim, a placa é só de caminhão', 'Sim, se for devagar'], 'Some o veículo e a carga. O limite é 3,0 m.', 'R-15'),
        AULA('Quem não pode entrar', `
Um desenho com risco vermelho proíbe a circulação **daquilo que está desenhado**. Só isso.

[[R-9|Caminhões]] [[R-10|Todos os motorizados]]
[[R-29|Pedestres]] [[R-20|Buzina]]

> Cuidado: o desenho do **carro** com risco não vale só para carros. Ele proíbe **todos os veículos automotores**, inclusive motos e caminhões. Já o desenho da moto proíbe só motos, motonetas e ciclomotores.

A **corneta** com risco proíbe buzinar. É comum perto de hospitais, onde o barulho atrapalha a recuperação das pessoas.

> Exemplo: uma rua do centro tem a placa do caminhão com risco. Carros, motos e ônibus passam normalmente. O motorista do caminhão procura outra rota, mesmo que a entrega seja ali.

Embaixo do símbolo pode haver uma informação extra, como "das 7h às 20h". Nesse caso, a proibição só existe naquele horário.
`),
        QUAL('Você está de carro. Qual destas vale para você?', ['R-10', 'R-37', 'R-38'], 'R-10', 'A do carro proíbe veículos automotores. As outras são de moto e de ônibus.'),
        P('Quem não pode passar por aqui?', 'Quem está a pé', ['Quem está de carro', 'Quem está de moto', 'Quem está de bicicleta'], 'O desenho é de um pedestre, com risco.', 'R-29'),
        RESUMO(['A placa mostra o máximo. Chuva, escola e movimento pedem menos.', 'Setas em cima e embaixo: altura. Dos lados: largura. Letra t: peso.', 'A medida conta com a carga.', 'Desenho com risco: aquele veículo não entra. O carro com risco vale para todos os motorizados.']),
      ]),
      licao('reg-uso', 'Lado certo e uso exclusivo', 6, [
        AULA('Espaço exclusivo', `
[[R-32|Só ônibus]] [[R-38|Ônibus proibido]]
O desenho é o mesmo e o sentido é oposto. O que muda é o risco:

- **Sem risco:** o espaço é **só daquele veículo**. Os outros não entram.
- **Com risco:** aquele veículo está **proibido**. Os outros entram.

[[R-34|Só bicicletas]] [[R-39|Só caminhões]]

> Por quê: faixas exclusivas separam veículos muito diferentes. O ônibus deixa de disputar espaço e a bicicleta fica longe dos carros.

> Exemplo: você está atrasado e a faixa de ônibus está vazia. Usar essa faixa de carro é infração **gravíssima**, mesmo por pouco tempo.

Em algumas cidades a exclusividade tem horário, escrito na placa. Fora dele, a faixa volta a ser de todos.
`),
        QUAL('Qual indica faixa só de ônibus?', ['R-38', 'R-32', 'R-27'], 'R-32', 'Sem risco, é exclusiva. Com risco, é proibida.'),
        LIGA('De quem é o espaço?', [['fig:R-34', 'Só bicicletas'], ['fig:R-39', 'Só caminhões'], ['fig:R-32', 'Só ônibus']], 'Sem risco, o desenho mostra o dono do espaço.'),
        AULA('Qual lado da pista', `
## Conserve-se à direita
[[R-23|Todos à direita]] [[R-27|Os grandes à direita]]
A primeira manda todos ficarem na direita. A segunda fala só com ônibus, caminhões e outros veículos de grande porte.

> Por quê: veículos pesados andam mais devagar e demoram mais para parar. Na direita, eles deixam a esquerda livre para quem vai ultrapassar.

Mesmo sem placa, a regra geral já é essa: **direita para os mais lentos e maiores, esquerda para ultrapassar** e para quem anda mais rápido.

## Contornar pelo lado certo
[[R-24b|Passe por este lado]]
A seta inclinada aparece na ponta de ilhas e canteiros. Ela mostra por que lado você deve passar pelo obstáculo.
`),
        P('O que esta placa pede?', 'Veículos grandes à direita', ['Caminhões proibidos', 'Só caminhões na via', 'Caminhões à esquerda'], 'Ônibus, caminhões e outros veículos de grande porte ficam na direita.', 'R-27'),
        VF('Sem placa nenhuma, veículos lentos podem ocupar a faixa da esquerda.', false, 'A faixa da esquerda serve para ultrapassar e para os mais rápidos. Os lentos ficam na direita.'),
        AULA('Mão dupla e caminho dividido', `
[[R-28|Duplo sentido]]
As setas opostas dizem que, dali em diante, a via tem **mão dupla**. É comum depois de um trecho de mão única. O risco é continuar usando a esquerda por hábito e dar de frente com alguém.

## Pedestres e ciclistas no mesmo caminho
[[R-36a|Ciclistas à esquerda]] [[R-36b|Ciclistas à direita]]
Leia como um mapa: cada um anda **do lado em que foi desenhado**. Separar evita o choque mais comum nesses caminhos, o da bicicleta com alguém distraído.

> Cuidado: essas placas valem para o pedestre e para o ciclista. A bicicleta é um veículo, e quem pedala também tem regras a cumprir.
`),
        VF('Depois desta placa, pode vir um carro na direção contrária.', true, 'As setas opostas indicam mão dupla.', 'R-28'),
        P('Pedestres e ciclistas dividem este caminho. Quem anda à esquerda?', 'Os ciclistas', ['Os pedestres', 'Qualquer um', 'Os motociclistas'], 'Cada um anda do lado em que está desenhado.', 'R-36a'),
        RESUMO(['Sem risco: exclusivo. Com risco: proibido.', 'Usar faixa exclusiva de ônibus é gravíssima.', 'Grandes e lentos na direita. Esquerda para ultrapassar.', 'Setas opostas: mão dupla, vem gente de frente.']),
      ]),
    ] },
    { titulo: 'Placas que avisam', sub: 'Amarelas: reduza antes de chegar.', licoes: [
      licao('adv-curvas', 'Curvas', 6, [
        AULA('Como ler as placas de curva', `
A seta é o seu caminho visto de cima. Comece pela **ponta de baixo**, onde você está, e siga o desenho até a ponta de cima.

[[A-2a|Curva à esquerda]] [[A-2b|Curva à direita]]

## Suave ou acentuada
[[A-1a|Acentuada à esquerda]] [[A-1b|Acentuada à direita]]
- **Traço arredondado:** curva comum.
- **Traço com quina:** curva **acentuada**, bem fechada. Reduza mais.

## Mais de uma curva
[[A-5a|Curva em S]] [[A-3a|Pista sinuosa]]
- **Curva em S:** duas curvas seguidas, uma para cada lado. A placa mostra para que lado é a primeira.
- **Pista sinuosa:** três ou mais curvas seguidas. O desenho parece uma cobra.

> Por quê: na curva em S, sair bem da primeira já é preparar a segunda. Quem acelera entre as duas chega rápido demais na próxima.
`),
        P('Para que lado é a curva?', 'Para a esquerda', ['Para a direita', 'Não há curva', 'Para os dois lados'], 'A seta sai de baixo e vira para a esquerda.', 'A-2a'),
        QUAL('Qual é a curva mais fechada?', ['A-2b', 'A-1b', 'A-5b'], 'A-1b', 'A quina de 90 graus indica curva acentuada.'),
        LIGA('Ligue o desenho ao nome', [['fig:A-1a', 'Curva acentuada'], ['fig:A-5a', 'Curva em S'], ['fig:A-3a', 'Pista sinuosa']], 'Uma quina, duas curvas, várias curvas.'),
        P('Nesta placa, para que lado é a primeira curva?', 'Para a esquerda', ['Para a direita', 'Não dá para saber', 'É uma reta'], 'Siga o traço de baixo para cima: ele vira primeiro para a esquerda.', 'A-5a'),
        AULA('O que fazer depois de ver a placa', `
A placa aparece **antes** da curva justamente para você frear ainda na reta. A sequência é sempre a mesma:

- veja a placa e tire o pé do acelerador
- freie **na reta**, até uma velocidade confortável
- entre na curva já devagar, sem frear nem trocar de faixa
- ao ver a saída, acelere aos poucos

> Por quê: o pneu tem uma quantidade limitada de aderência. Na curva, ele já usa boa parte dela para segurar o carro na pista. Se você frear forte ali, pede mais do que o pneu pode dar, e o carro escorrega.

> Exemplo: numa curva acentuada à direita, quem entra rápido é jogado para a **esquerda**, para a pista contrária. Por isso tantas batidas de frente acontecem em curvas.

Em pista molhada, reduza ainda mais. E nunca ultrapasse em curva sem visão.
`),
        P('Quando você reduz para fazer uma curva?', 'Antes de entrar nela', ['No meio dela', 'Só na saída', 'Só se escorregar'], 'Frear dentro da curva pode fazer o carro derrapar.'),
        VF('Se percebi tarde a curva, o melhor é frear forte no meio dela.', false, 'A freada forte dentro da curva pode fazer o carro derrapar. Alivie o acelerador e freie com suavidade.'),
        RESUMO(['Leia a seta de baixo para cima.', 'Quina: curva acentuada. Duas curvas: S. Três ou mais: pista sinuosa.', 'Freie na reta, antes de entrar.', 'Rápido demais, o carro vai para fora da curva.']),
      ]),
      licao('adv-cruz', 'Cruzamentos', 6, [
        AULA('As placas são um mapa', `
Nas placas de cruzamento, o traço preto mostra as ruas **vistas de cima**. Você vem de baixo.

[[A-6|Cruzamento]] [[A-8|Interseção em T]]
[[A-9|Bifurcação em Y]] [[A-7b|Via lateral à direita]]

| Desenho | O que esperar |
|---|---|
| Cruz | veículos vindo dos dois lados |
| T | a sua via acaba: vire para um lado |
| Y | a via se divide em duas |
| Traço de um lado | carros entrando por aquele lado |

> Por quê: cada formato pede uma atenção diferente. Na cruz você olha para os dois lados. Na via lateral, o perigo entra por um lado só. No T, quem não reduz passa direto e sai da pista.

> Exemplo: você vê o T e pretende virar à esquerda. Dê seta cedo, reduza, posicione-se perto do centro e dê a vez a quem já circula na outra via.
`),
        LIGA('Ligue a placa à via', [['fig:A-6', 'Cruzamento'], ['fig:A-8', 'Via termina em T'], ['fig:A-9', 'Via se divide em Y']], 'Veja o desenho como se fosse a rua vista de cima.'),
        P('Você chega a esta interseção. O que não dá para fazer?', 'Seguir reto', ['Virar à esquerda', 'Virar à direita', 'Reduzir e olhar'], 'Na interseção em T, a sua via acaba. Você vira para um dos lados.', 'A-8'),
        P('Esta placa avisa que veículos podem entrar:', 'pela direita', ['pela esquerda', 'pelos dois lados', 'de frente'], 'O traço menor sai só do lado direito.', 'A-7b'),
        AULA('Avisos de rotatória, PARE e semáforo', `
## Rotatória
[[A-12|Aviso de rotatória]] [[R-33|Ordem na rotatória]]
As duas têm setas em círculo. A **amarela** vem antes e avisa: reduza e prepare-se para dar a vez. A **redonda** fica na rotatória e obriga o sentido de giro.

## Parada e semáforo à frente
[[A-15|PARE à frente]] [[A-14|Semáforo à frente]]
São avisos do que vem depois. Aparecem onde a placa PARE ou o semáforo ficam escondidos, como depois de uma curva ou de uma subida.

> Cuidado: não pare ao lado da placa amarela. Ela não é o PARE, é o aviso dele. Você **reduz** agora e para lá na frente, no lugar certo.

> Exemplo: numa avenida em descida, você vê o aviso de semáforo. Tire o pé e verifique o espelho. Se o sinal estiver vermelho, a freada será suave e quem vem atrás terá tempo de reagir.
`),
        QUAL('Qual avisa que há uma rotatória adiante?', ['R-33', 'A-12', 'A-9'], 'A-12', 'A amarela avisa antes. A redonda, na própria rotatória, manda.'),
        P('O que você faz ao ver esta placa?', 'Reduzo, há semáforo adiante', ['Paro ao lado da placa', 'Acelero antes do vermelho', 'Volto pelo mesmo caminho'], 'Ela dá tempo para você se preparar.', 'A-14'),
        VF('Ao ver a placa amarela com o desenho do PARE, devo parar ali mesmo.', false, 'Ela só avisa que há uma parada obrigatória adiante. Reduza e pare no cruzamento.', 'A-15'),
        RESUMO(['Leia o desenho como um mapa, com você embaixo.', 'No T, a sua via acaba. Não dá para seguir reto.', 'Amarela avisa da rotatória. Redonda manda contornar.', 'Aviso de PARE ou semáforo: reduza agora, pare lá na frente.']),
      ]),
      licao('adv-pista', 'O estado da pista', 7, [
        AULA('Relevo e formato da pista', `
## Lombada, depressão e pista irregular
[[A-18|Lombada]] [[A-19|Depressão]] [[A-17|Pista irregular]]
O desenho imita o chão visto de lado. **Um calombo para cima** é lombada. **Um afundado** é depressão. **Vários calombos** são pista irregular, com ondulações ou buracos.

Passar rápido danifica a suspensão e pode fazer você perder o controle, principalmente de moto.

## Descida e subida
[[A-20a|Declive acentuado]] [[A-20b|Aclive acentuado]]
**Declive** é descida. **Aclive** é subida.

Na descida forte, engate uma marcha **reduzida** e deixe o motor segurar o carro. Isso é o **freio motor**.

> Por quê: pisar no freio sem parar esquenta as pastilhas e o fluido. Muito quente, o freio perde força e pode falhar justamente no fim da descida.

> Cuidado: descer em ponto morto tira o freio motor e é infração. O carro ganha velocidade, e só o pedal o segura.
`),
        QUAL('Qual avisa de uma depressão?', ['A-17', 'A-18', 'A-19'], 'A-19', 'Na depressão o traço afunda. Com três calombos, é pista irregular.'),
        P('Declive acentuado: o que você faz?', 'Desço com marcha reduzida', ['Desço em ponto morto', 'Desligo o motor', 'Piso direto no freio'], 'O freio motor evita esquentar os freios.', 'A-20a'),
        AULA('A pista que encolhe ou muda de mão', `
## Estreitamento
[[A-21a|Dos dois lados]] [[A-21b|À esquerda]] [[A-21c|À direita]]
As linhas da placa são as bordas da pista. Veja **qual borda entra**: é daquele lado que o espaço acaba. Se a sua faixa vai acabar, dê seta cedo e encaixe-se com calma.

[[A-22|Ponte estreita]]
Na ponte estreita, reduza e veja se cabem os dois. Se vier um caminhão, espere ele passar.

## Mão dupla adiante
[[A-25|Mão dupla à frente]]
Esta merece atenção especial. Você está numa via de **mão única** e ela vai virar **mão dupla**. A faixa da esquerda, que era sua, passa a ser de quem vem de frente.

> Exemplo: você ultrapassa um caminhão pela esquerda numa pista de mão única e vê essa placa. Termine logo a manobra ou desista, e volte para a direita antes do fim do trecho.
`),
        QUAL('A pista vai estreitar dos dois lados. Qual placa?', ['A-21a', 'A-21b', 'A-22'], 'A-21a', 'Quando os dois lados se fecham, o estreitamento é ao centro. A A-22 é ponte estreita.'),
        P('Nesta placa, de que lado a pista perde espaço?', 'Do lado direito', ['Do lado esquerdo', 'Dos dois lados', 'De nenhum'], 'É a borda da direita que entra na pista.', 'A-21c'),
        AULA('Perigos no chão e no ar', `
[[A-28|Escorregadia]] [[A-29|Cascalho]]
[[A-27|Desmoronamento]] [[A-44|Vento lateral]]

- **Pista escorregadia:** reduza antes e evite freadas e viradas bruscas.
- **Cascalho:** as pedras soltas tiram a aderência e voam nos vidros. Aumente a distância.
- **Desmoronamento:** podem cair pedras ou terra. Não pare nesse trecho.
- **Vento lateral:** segure o volante com as duas mãos. O vento empurra mais as motos, os caminhões-baú e os carros com carga no teto.

> Por quê: em três dos quatro casos, o que falta é aderência ou estabilidade. A resposta é a mesma: menos velocidade, movimentos suaves e mais distância.

> Cuidado: ao sair de um túnel ou de trás de um caminhão, o vento bate de repente. Segure firme antes de perder a proteção.
`),
        LIGA('Ligue o perigo', [['fig:A-27', 'Pedras podem cair'], ['fig:A-28', 'Pista escorrega'], ['fig:A-29', 'Cascalho solto'], ['fig:A-44', 'Vento de lado']], 'Reduza em todas. No vento lateral, segure firme o volante.'),
        VF('Depois desta placa, posso continuar usando a faixa da esquerda para ultrapassar sem olhar.', false, 'A pista passa a ser de mão dupla: ali podem vir carros no sentido contrário.', 'A-25'),
        RESUMO(['Calombo para cima é lombada, para baixo é depressão.', 'Na descida, marcha reduzida. Ponto morto é infração.', 'No estreitamento, veja que borda entra.', 'Mão dupla adiante: a sua esquerda passa a ser de quem vem de frente.']),
      ]),
      licao('adv-vida', 'Gente, animais e trens', 7, [
        AULA('Pessoas perto da pista', `
[[A-32a|Pedestres por perto]] [[A-32b|Faixa adiante]]
O pedestre sozinho avisa que há **gente a pé** na região. Com as listras embaixo dos pés, avisa de uma **faixa de pedestres** logo adiante.

## Escola e crianças
[[A-33a|Área escolar]] [[A-34|Crianças]]
- **Duas pessoas andando:** área escolar. Os horários de entrada e saída são os mais perigosos.
- **Criança com bola:** lugar onde crianças brincam, como praças e parques.

> Por quê: a criança não calcula bem a velocidade e a distância dos carros. Como é baixa, some atrás de um carro estacionado. E ela corre atrás da bola sem olhar.

Deixar de reduzir perto de escolas, hospitais, estações de embarque ou onde há muitos pedestres é infração **gravíssima**, mesmo abaixo do limite da placa.

> Exemplo: uma bola cruza a rua à sua frente. Não espere a criança aparecer: pare. Ela costuma vir logo atrás.
`),
        QUAL('Qual é a de área escolar?', ['A-32a', 'A-33a', 'A-34'], 'A-33a', 'Adulto e criança de mãos dadas: escola. A criança com bola avisa de lugar em que elas brincam.'),
        P('Há crianças brincando por perto. O que você faz?', 'Reduzo e fico pronto para parar', ['Buzino sem parar', 'Passo rápido, para sair logo', 'Mantenho a velocidade'], 'Atrás da bola vem uma criança.', 'A-34'),
        AULA('Animais e rua sem saída', `
[[A-35|Animais]] [[A-36|Animais selvagens]]
O boi avisa de **animais de criação**, comuns em estradas rurais. O veado avisa de **animais selvagens**, em regiões de mata.

Um animal na pista é imprevisível. Reduza bastante, passe longe e **não buzine nem pisque o farol alto**: o susto pode fazê-lo correr para a sua frente. Se houver um, espere outros, porque muitos andam em grupo.

> Cuidado: não desvie de repente para a pista contrária. Bater de frente com um carro costuma ser pior. Freie em linha reta e segure firme o volante.

## Rua sem saída
[[A-45|Sem saída]]
Ela poupa você de entrar à toa e ter de manobrar em lugar apertado. Entrar não é proibido.
`),
        VF('Há um boi na beira da estrada. Buzinar forte ajuda a afastá-lo com segurança.', false, 'O susto pode levar o animal para a pista. Reduza e passe devagar, longe dele.'),
        AULA('Passagem de nível', `
É o lugar onde a rua cruza a linha do trem.

[[A-39|Sem barreira]] [[A-40|Com barreira]] [[A-41|Cruz de Santo André]]

- **Sem barreira:** não há cancela. A decisão é só sua.
- **Com barreira:** há uma cancela que abaixa.
- **Cruz de Santo André:** fica junto dos trilhos e marca o lugar exato do cruzamento.

> Por quê: um trem carregado pode precisar de mais de um quilômetro para parar, e não tem como desviar. Por isso a preferência é **sempre dele**.

## O jeito certo
Reduza, **pare antes dos trilhos**, abaixe o som, olhe os dois lados e escute. Só atravesse se houver espaço livre para o carro inteiro do outro lado. Cruze sem parar e sem trocar de marcha em cima dos trilhos.

Não parar antes de cruzar a linha férrea é infração **gravíssima**.

> Cuidado: com a cancela abaixada, espere até ela subir por completo. Depois de um trem pode vir outro, no sentido contrário.
`),
        P('Não há cancela nesta passagem. Quem garante que o trem não vem?', 'Só você, olhando e escutando', ['O guarda da estação', 'O motorista do trem', 'A própria placa'], 'Pare, olhe e escute antes de cruzar.', 'A-39'),
        QUAL('Qual avisa de trilho sem cancela?', ['A-39', 'A-40', 'A-16'], 'A-39', 'A cerca é a cancela. O bonde é outra placa.'),
        ORDEM('Passagem de nível sem cancela', ['Reduzir', 'Parar antes do trilho', 'Olhar os dois lados', 'Atravessar'], 'O trem não consegue parar a tempo. A preferência é sempre dele.'),
        P('O que esta placa informa?', 'A rua não tem saída', ['A rua é particular', 'A saída está fechada hoje', 'É proibido entrar'], 'Decida antes de entrar, para não precisar manobrar.', 'A-45'),
        P('O trânsito parou logo depois dos trilhos e não cabe o seu carro. O que você faz?', 'Espero antes dos trilhos', ['Paro em cima dos trilhos', 'Avanço devagar', 'Sigo colado no da frente'], 'Só cruze se houver espaço para sair do outro lado.'),
        RESUMO(['Perto de escola, reduza. Não reduzir é gravíssima.', 'Com animais: devagar, longe e sem buzina.', 'O trem sempre tem a preferência.', 'Pare antes dos trilhos, olhe, escute e só cruze se houver espaço do outro lado.']),
      ]),
    ] },
    { titulo: 'O resto da rua', sub: 'Placas de caminho, faixas, luzes e gestos.', licoes: [
      licao('indicacao', 'Placas que orientam', 5, [
        AULA('Placas que orientam', `
As placas de **indicação** respondem a perguntas de quem está no caminho: onde estou, para onde vou, falta quanto, onde há um posto.

## Caminho e distância
[[destino|Destinos e direções]]
As **verdes** mostram cidades, bairros, saídas e distâncias. Também há placas pequenas que identificam rodovias e marcam os quilômetros.

> Exemplo: seu carro quebrou na rodovia. A placa do quilômetro diz ao socorro exatamente onde você está. Guarde o número da última que viu.

## Serviços
[[S-4|Abastecimento]] [[S-5|Pronto-socorro]]
[[S-3|Oficina]] [[S-8|Borracheiro]]
As **azuis** têm um desenho para cada serviço. Duas se confundem: a **ferramenta** é a oficina mecânica, o **pneu** é o borracheiro.

## Turismo
[[TNA-05|Cachoeira]] [[THC-05|Museu]]
As **marrons** mostram passeios naturais, históricos e culturais.

> Por quê: nenhuma dessas dá ordem. Você pode ignorar o destino e seguir outro caminho sem cometer infração. Só não pode desobedecer às de regulamentação que estiverem no trajeto.
`),
        VF('A placa de indicação me obriga a seguir para o destino que ela mostra.', false, 'Ela só informa. Quem manda é a de regulamentação.'),
        LIGA('Que serviço é?', [['fig:S-5', 'Pronto-socorro'], ['fig:S-3', 'Oficina'], ['fig:S-8', 'Borracheiro'], ['fig:S-9', 'Hotel']], 'O pneu é o borracheiro. A ferramenta é a oficina mecânica.'),
        P('O carro quebrou na rodovia e você liga para o socorro. O que ajuda mais a achar você?', 'O quilômetro e o sentido da via', ['A cor do seu carro', 'O nome do posto anterior', 'A hora em que parou'], 'O número do quilômetro e o sentido em que você ia dão o ponto exato.'),
        AULA('Obras e placas educativas', `
## Laranja: sinalização de obras
[[obra|Obra adiante]]
Trecho em obras tem pista estreita, desvios, máquinas e pessoas a pé. A sinalização laranja é temporária, mas é **obrigatória** enquanto estiver ali.

O que fazer:

- reduza ao ver a primeira placa, e não ao chegar aos cones
- siga o caminho marcado, mesmo que a pintura antiga da pista mostre outro
- obedeça ao trabalhador que controla a passagem
- aumente a distância e não ultrapasse

> Por quê: o trabalhador está a poucos passos dos carros e, muitas vezes, de costas para você. A velocidade que é segura na pista normal não é segura ali.

## Placas educativas
São as que lembram um bom comportamento: "use o cinto", "se beber, não dirija". Elas não criam regra nova, mas reforçam uma que já existe.
`),
        P('O que você faz ao ver a placa?', 'Reduzo e sigo a sinalização da obra', ['Ignoro, porque ela é provisória', 'Sigo o caminho de sempre', 'Paro no meio da pista'], 'Provisória, mas vale. E há trabalhadores na pista.', 'obra'),
        P('Você precisa abastecer. Que cor de placa procura?', 'Azul', ['Verde', 'Marrom', 'Laranja'], 'Azul é serviço.'),
        RESUMO(['Indicação informa: não obriga nem proíbe.', 'Verde é caminho, azul é serviço, marrom é turismo.', 'Ferramenta é oficina, pneu é borracheiro.', 'Laranja é temporária e vale: reduza cedo e siga o desvio.']),
      ]),
      licao('linhas', 'Amarela e branca', 5, [
        AULA('A cor da linha: quem vem do outro lado', `
Olhe primeiro para a **cor** da linha que divide a pista. Ela diz se os carros do outro lado vão para o mesmo sentido que você.

## Amarela: sentidos contrários
[[linha:seca|Mão dupla]]
A linha **amarela** separa fluxos **opostos**. Do outro lado dela, os carros vêm de frente.

## Branca: mesmo sentido
[[linha:branca|Mesmo sentido]]
A linha **branca** separa faixas que vão para o **mesmo lado**. Ela também marca as bordas da pista, as setas, as letras e as faixas de pedestres.

> Exemplo: você entra numa rua que não conhece, sem placa. A linha do centro é amarela: é mão dupla, fique à direita. Se todas as linhas forem brancas, os carros vão todos para o mesmo lado.

> Por quê: confundir as duas é entrar na contramão. À noite, sem ninguém por perto, a cor da linha pode ser a única pista de que a via é de mão dupla.
`),
        P('A linha do centro é amarela. O que isso diz?', 'A via é de mão dupla', ['A via é de mão única', 'Há uma ciclovia', 'A via está em obras'], 'Amarela no centro separa sentidos opostos.', 'linha:cont'),
        AULA('O traço: pode ou não pode cruzar', `
Depois da cor, olhe o **traço**.

- **Seccionada (falhada):** você **pode** cruzar para ultrapassar ou mudar de faixa, se for seguro.
- **Contínua (cheia):** você **não pode**.

[[linha:cont|Amarela contínua]] [[linha:dupla|Dupla contínua]]
A dupla contínua proíbe a ultrapassagem **nos dois sentidos**.

## Uma de cada
[[linha:mista|Contínua e seccionada]]
Quando há duas linhas diferentes, vale a que está **mais perto de você**. No desenho, o carro azul tem a falhada do seu lado: pode ultrapassar. O vermelho tem a cheia: não pode.

> Por quê: numa subida com curva, quem desce às vezes enxerga longe e quem sobe não vê nada. A mesma pista fica segura para um e perigosa para o outro.

> Cuidado: linha falhada é **permissão, não garantia**. Com alguém vindo de frente, neblina ou curva logo adiante, não ultrapasse.

## Quanto custa
Ultrapassar pela contramão sobre a linha amarela contínua é infração **gravíssima, com multa por 5**.
`),
        QUAL('Em qual a ultrapassagem é permitida?', ['linha:cont', 'linha:dupla', 'linha:seca'], 'linha:seca', 'Só a linha falhada permite, e só com segurança.'),
        P('Quem pode ultrapassar?', 'Só o azul', ['Só o vermelho', 'Os dois', 'Nenhum dos dois'], 'A linha falhada está do lado do carro azul.', 'linha:mista'),
        VF('Linha branca contínua entre faixas: não posso trocar de faixa ali.', true, 'Cheia é proibição, amarela ou branca.', 'linha:brancacont'),
        P('A linha é falhada do seu lado, mas vem um carro de frente. O que você faz?', 'Espero, mesmo sendo permitido', ['Ultrapasso, a linha permite', 'Pisco o farol e vou', 'Passo pelo acostamento'], 'A linha só diz que não é proibido. Quem garante a segurança é você.', 'linha:seca'),
        RESUMO(['Amarela: sentidos contrários. Branca: mesmo sentido.', 'Falhada: pode, se for seguro. Contínua: não pode.', 'Duas linhas diferentes: vale a que está do seu lado.', 'Ultrapassar na amarela contínua: gravíssima, vezes 5.']),
      ]),
      licao('chao', 'Outras marcas no chão', 6, [
        AULA('Onde parar e onde não parar', `
## Linha de retenção
[[chao:retencao|Pare antes dela]]
É a linha branca **grossa e atravessada** na sua faixa. No vermelho ou na placa PARE, você para **antes** dela.

> Por quê: ela fica recuada para deixar a faixa de pedestres livre e para o motorista enxergar o semáforo. Parar em cima da faixa empurra o pedestre para o meio dos carros.

Parar sobre a faixa de pedestres na mudança do sinal é infração **média**.

## Área de conflito
[[chao:conflito|Não pare aqui]]
O quadriculado amarelo marca um espaço que precisa ficar **sempre livre**: um cruzamento, por exemplo, ou a saída dos bombeiros. Você pode **passar** por ele. O que não pode é **ficar parado** em cima.

> Exemplo: sinal verde, mas a fila do outro lado está parada. Espere antes do quadriculado. Se entrar e o sinal fechar, você bloqueia a rua que cruza.

A mesma ideia vale em cruzamentos **sem** o quadriculado: não entre se puder ficar preso no meio.
`),
        P('Onde o carro deve parar no vermelho?', 'Antes da linha de retenção', ['Em cima da faixa', 'Depois da faixa', 'No meio do cruzamento'], 'Assim a faixa fica livre para quem atravessa.', 'chao:retencao'),
        VF('Com o sinal verde, posso entrar no quadriculado mesmo com o trânsito parado à frente.', false, 'Você ficaria parado no cruzamento, travando os outros.', 'chao:conflito'),
        AULA('Áreas, cores e símbolos no chão', `
## Área zebrada
[[chao:zebrado|Não circule aqui]]
As listras inclinadas marcam um pedaço da pista que **não é para rodar nem estacionar**. Ele aparece onde a pista se divide ou se junta e serve para afastar os fluxos. Cortar caminho por ali coloca você na frente de quem não espera.

## O que cada cor diz

| Cor | Uso |
|---|---|
| Amarela | sentidos opostos e proibição de estacionar junto à guia |
| Branca | mesmo sentido, faixas de pedestres, setas e letras |
| Vermelha | ciclofaixas e ciclovias |
| Azul | vagas de pessoas com deficiência |

> Cuidado: a vaga azul só vale para quem tem a **credencial** visível no veículo. Estacionar sem ela é gravíssima, mesmo que você fique dentro do carro.

As **setas** pintadas na faixa também obrigam: se a sua faixa tem só a seta para a direita, você deve virar à direita. Escolha a faixa certa com antecedência.
`),
        LIGA('Ligue a cor ao uso', [['Azul', 'Vaga reservada'], ['Vermelha', 'Bicicletas'], ['Amarela na guia', 'Não estacione']], 'As cores no chão também são sinais.'),
        P('Sua faixa tem apenas uma seta pintada para a direita. Você queria ir reto. E agora?', 'Viro à direita e volto depois', ['Sigo reto com cuidado', 'Paro e dou ré', 'Mudo de faixa na linha contínua'], 'Errou a faixa? Siga a seta e refaça o caminho adiante. É mais rápido que uma batida.'),
        AULA('Dispositivos auxiliares', `
São objetos que **reforçam** os outros sinais e deixam o traçado mais visível:

- **Tachas e tachões:** peças presas no chão, muitas com refletivo. As tachas mostram o traçado. Os tachões, maiores, também desestimulam cruzar a linha.
- **Balizadores e delineadores:** marcam as bordas e as curvas.
- **Marcadores de perigo:** placas listradas em pilares e obstáculos.
- **Cones e cavaletes:** canalizam o trânsito em obras e acidentes.
- **Defensas e barreiras:** seguram o veículo que sai da pista.

> Por quê: à noite e com chuva, a pintura quase some. O refletivo devolve a luz do seu farol e desenha a pista no escuro.

> Exemplo: numa curva à noite, os pontinhos brilhantes à frente viram para a esquerda. Antes de ver o asfalto, você já sabe para que lado a curva vai.
`),
        P('Para que servem as tachas refletivas na pista?', 'Mostrar o traçado à noite', ['Fazer o carro parar', 'Marcar vaga de táxi', 'Medir a velocidade'], 'Elas refletem o farol e desenham a pista no escuro.'),
        RESUMO(['Pare antes da linha de retenção, com a faixa livre.', 'Quadriculado amarelo: pode passar, não pode parar.', 'Área zebrada: não circule.', 'Azul é vaga com credencial, vermelha é bicicleta.', 'Tachas e balizadores desenham a pista no escuro.']),
      ]),
      licao('semaforo', 'O semáforo', 6, [
        AULA('Vermelho e amarelo', `
## Vermelho: pare
[[semaforo:vermelho|Pare]]
Você para **antes da linha de retenção** e espera. Avançar o vermelho é infração **gravíssima**, com 7 pontos.

> Por quê: no mesmo instante em que o seu sinal está vermelho, o da outra rua está verde, e quem vem de lá não espera ninguém. A batida é na lateral, onde o carro protege menos.

## Amarelo: atenção
[[semaforo:amarelo|Pare, se der]]
O amarelo quer dizer que **o vermelho vem aí**, e a regra é parar. A única exceção é quando você já está tão perto que frear de repente seria perigoso para quem vem atrás.

> Exemplo: você está a 50 metros do cruzamento e o sinal fica amarelo. Dá para parar com calma: pare. Se está a poucos metros, com alguém colado na traseira, siga e saia logo do cruzamento.

> Cuidado: acelerar no amarelo é a pior escolha. Você chega ao cruzamento mais rápido e justamente quando os outros vão arrancar.
`),
        P('O sinal ficou amarelo e dá para parar com calma. O que você faz?', 'Paro', ['Acelero', 'Buzino e passo', 'Mudo de faixa'], 'O amarelo avisa que o vermelho vem aí. Ele não é um convite para correr.', 'semaforo:amarelo'),
        AULA('Verde não é "arranque"', `
[[semaforo:verde|Siga, se estiver livre]]
O verde diz que você **pode** seguir, se o caminho estiver livre. Antes de sair, confira três coisas:

- **ainda há pedestre atravessando?** Espere ele terminar. O direito é dele, mesmo que o sinal tenha mudado
- **alguém está avançando o vermelho?** Olhe os dois lados antes de arrancar
- **há espaço do outro lado?** Se a fila está parada, não entre no cruzamento

> Por quê: ter razão não evita a batida. O primeiro da fila é quem mais sofre quando alguém fura o vermelho.

## Seta luminosa
A seta verde libera **só o movimento que ela aponta**. Com vermelho no centro e seta verde para a direita, você só pode virar à direita.

## Virar à direita no vermelho
Só é permitido **onde houver sinalização dizendo que pode**. Mesmo ali, você dá a vez a pedestres e a quem vem pela via. Sem essa sinalização, o vermelho vale para todos os movimentos.
`),
        VF('Sinal verde e trânsito parado do outro lado: posso entrar no cruzamento.', false, 'Só entre se houver espaço para sair. Senão, você trava os outros.', 'semaforo:verde'),
        P('Vermelho no centro e seta verde para a direita. O que pode?', 'Só virar à direita', ['Seguir em frente', 'Virar para os dois lados', 'Nada, por causa do vermelho'], 'A seta vale para o lado que ela aponta.'),
        P('Sinal vermelho, sem seta e sem placa. Posso virar à direita se a rua estiver vazia?', 'Não, só onde a sinalização permitir', ['Sim, à direita sempre pode', 'Sim, se eu der seta', 'Sim, fora do horário de pico'], 'A lei libera a conversão à direita no vermelho apenas onde houver sinalização permitindo.'),
        AULA('Piscando, apagado e o do pedestre', `
## Amarelo piscando
O cruzamento está **sem controle**, em geral de madrugada ou com defeito. Reduza, olhe e siga as placas. Se não houver nenhuma, valem as regras gerais de preferência.

## Apagado
Faça o mesmo que no amarelo piscando, com ainda mais cuidado: alguns motoristas não percebem que há um cruzamento.

## Semáforo do pedestre
- **Bonequinho verde:** pode atravessar.
- **Vermelho piscando:** quem já começou termina. Quem não começou espera.
- **Vermelho:** não atravesse.

> Exemplo: o bonequinho pisca e há uma senhora no meio da faixa. O seu sinal abre. Você espera, porque ela começou a travessia no tempo certo.
`),
        ORDEM('Em que ordem as luzes acendem?', ['Verde', 'Amarelo', 'Vermelho'], 'Do verde vem o amarelo, e dele o vermelho.'),
        VF('Semáforo no amarelo piscando: posso passar sem reduzir, porque não está vermelho.', false, 'Ele avisa que o cruzamento está sem controle. Reduza e obedeça às regras de preferência.'),
        RESUMO(['Vermelho: pare antes da linha. Avançar é gravíssima.', 'Amarelo: pare, a não ser que a freada seja perigosa.', 'Verde: só siga com o cruzamento livre e sem pedestre terminando.', 'Direita no vermelho: só com sinalização permitindo.', 'Piscando ou apagado: reduza e siga as regras de preferência.']),
      ]),
      licao('gestos', 'Gestos e apitos', 6, [
        AULA('Os gestos do agente', `
O agente fala com os braços, e a ordem dele vale mais que o semáforo. São poucos gestos, e cada um tem uma lógica.

## Um braço para cima: todos param
[[agente:todos|Todos param]]
Braço na vertical, palma para a frente. Param **todos os veículos, de todos os sentidos**. Quem já está dentro do cruzamento termina de passar.

## Braços abertos: param dois lados
[[agente:lados|Param frente e costas]]
Imagine os braços como uma **barreira**. Param os veículos cuja direção é **cortada pelos braços**: os que vêm de frente e os que vêm de trás do agente. Quem vem pelos lados, na direção dos braços, pode seguir.

> Exemplo: você se aproxima e vê o peito do agente, com os braços abertos. A barreira está na sua frente: pare. Se você vê o agente de lado, a passagem é sua.

## Reduza e siga
[[agente:devagar|Reduza]] [[agente:siga|Siga]]
Palma para baixo, subindo e descendo: **diminua a velocidade**. Antebraço vindo em direção ao corpo, como quem chama: **siga**.
`),
        P('O agente está assim. Quem para?', 'Todos os veículos', ['Só quem está atrás dele', 'Só os caminhões', 'Ninguém'], 'O braço erguido na vertical vale para todos os sentidos.', 'agente:todos'),
        LIGA('Ligue o gesto à ordem', [['fig:agente:todos', 'Todos param'], ['fig:agente:devagar', 'Reduza'], ['fig:agente:siga', 'Siga']], 'O antebraço que vem em direção ao corpo chama você.'),
        P('Você vê o agente de lado, com os braços abertos. O que faz?', 'Sigo, a passagem é minha', ['Paro, os braços estão abertos', 'Dou marcha à ré', 'Espero um apito longo'], 'Param os que vêm de frente e de costas para ele. Quem vê o agente de lado segue.', 'agente:lados'),
        AULA('Os apitos', `
O apito acompanha o gesto e chama a atenção de quem ainda não viu o agente. São só três:

| Apito | Ordem |
|---|---|
| Um silvo breve | siga |
| Dois silvos breves | pare |
| Um silvo longo | diminua a marcha |

> Na prova: a troca mais comum é achar que o apito longo manda parar. Guarde assim: **um curto anda, dois curtos param, o longo freia aos poucos**.

> Exemplo: numa saída de escola, você ouve dois apitos curtos e vê a mão erguida. Pare, mesmo que não entenda o motivo. O agente está vendo algo que você não vê.
`),
        LIGA('Ligue o apito', [['Um breve', 'Siga'], ['Dois breves', 'Pare'], ['Um longo', 'Diminua a marcha']], 'Um curto anda, dois curtos param.'),
        AULA('Quando a sua seta não funciona', `
O motorista também pode avisar com o **braço esquerdo**, para fora da janela:

[[gesto:esq|Vou à esquerda]] [[gesto:dir|Vou à direita]] [[gesto:para|Vou reduzir]]

- **Esticado na horizontal:** vou virar à **esquerda**.
- **Dobrado, mão para cima:** vou virar à **direita**.
- **Para baixo, subindo e descendo:** vou **reduzir ou parar**.

> Por quê: ninguém consegue esticar o braço direito para fora do carro de um jeito que todos vejam. Por isso a direita é indicada com o braço esquerdo dobrado, como se a mão apontasse por cima do teto.

Ciclistas e motociclistas usam os mesmos sinais. Reconhecer o gesto deles ajuda você a não fechar quem está avisando que vai virar.

> Cuidado: o gesto resolve uma emergência, e não substitui o conserto. Rodar com a luz queimada é infração.
`),
        P('O que este motorista vai fazer?', 'Virar à direita', ['Virar à esquerda', 'Reduzir ou parar', 'Dar marcha à ré'], 'Braço dobrado, com a mão para cima: direita.', 'gesto:dir'),
        P('O ciclista à sua frente estica o braço esquerdo na horizontal. O que ele vai fazer?', 'Virar à esquerda', ['Virar à direita', 'Parar', 'Deixar você passar'], 'Braço esticado indica esquerda. Espere, não ultrapasse por esse lado.'),
        RESUMO(['Braço para cima: todos param.', 'Braços abertos: param frente e costas. Quem vê o agente de lado segue.', 'Um curto: siga. Dois curtos: pare. Um longo: diminua.', 'Braço esticado: esquerda. Dobrado para cima: direita. Para baixo: reduzir.']),
      ]),
    ] },
  ],
}
