// Curso 2: normas de circulação. Conferido com o CTB, arts. 26 a 71.
import { AULA, RESUMO, P, VF, QUAL, LIGA, ORDEM, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'circulacao', titulo: 'Circulação', sub: 'Quem passa, a que velocidade e por onde.', guia: 'caio', fala: 'Vamos rodar? Aqui você descobre quem passa e a que velocidade.', cor: '#8FA4FF',
  unidades: [
    { titulo: 'Quem passa primeiro', sub: 'As questões que mais confundem, uma regra por vez.', licoes: [
      licao('pref-cruz', 'Cruzamento sem placa', 7, [
        AULA('Quem passa quando não há sinal', `
A maioria dos cruzamentos de bairro não tem semáforo, e muitos não têm nem placa. Para dois motoristas não decidirem a mesma coisa ao mesmo tempo, a lei criou **três regras**. Você testa na ordem e para na primeira que servir.

## 1ª regra: a rodovia
Se só uma das vias é **rodovia**, passa quem vem por ela.

> Por quê: na rodovia os carros vêm rápido e precisam de muito espaço para parar. Quem vem da rua ou da estrada de terra está devagar e consegue esperar.

## 2ª regra: a rotatória
Passa quem **já está circulando** nela. Quem vai entrar espera.

> Por quê: se quem está dentro tivesse de parar para os outros entrarem, a rotatória encheria e ninguém sairia.

> Exemplo: você chega à rotatória e vem um carro girando pela sua esquerda. Espere ele passar e entre no espaço seguinte. Não importa quem chegou primeiro.
`),
        VF('Uma rodovia cruza uma rua, sem sinalização. Quem vem pela rodovia passa primeiro.', true, 'É a primeira regra.'),
        P('Você vai entrar na rotatória e vem um carro circulando nela. Quem passa?', 'O carro que já circula', ['Você', 'O mais rápido', 'O maior'], 'Dentro da rotatória tem a vez.'),
        AULA('3ª regra: a direita', `
Nos demais casos, passa quem vem **pela sua direita**.

[[cruz:A baixo cima, B direita esquerda|B vem pela direita de A: B passa]]

## Como não se confundir
Não pense no mapa. Pense em **você sentado no carro**. Estenda a mão direita: se vem alguém daquele lado, a vez é dele.

Para resolver uma questão da prova, sente-se em **cada** carro:

- no lugar de A, B aparece à direita. A espera
- no lugar de B, A aparece à esquerda. B não tem ninguém à direita e passa

Quem **não tem ninguém à direita** passa primeiro.

> Cuidado: a direita é a do motorista, e não a do papel. Um carro que desce do alto do desenho tem a direita dele do lado **esquerdo** da figura. É aqui que mais gente erra.
`),
        P('Quem passa primeiro?', 'A', ['B', 'Os dois juntos', 'Quem buzinar'], 'Sente no lugar de B: A aparece à direita dele. Então B espera.', 'cruz:A baixo cima, B esquerda direita'),
        P('E agora, quem passa primeiro?', 'B', ['A', 'O que virar', 'O mais novo'], 'B vem pela direita de A. Olhando do lugar de B, A está à esquerda.', 'cruz:A cima baixo, B esquerda direita'),
        P('Chegam três carros: um não tem ninguém à direita. O que ele faz?', 'Passa primeiro', ['Espera os outros dois', 'Passa por último', 'Buzina e espera'], 'Resolva sempre a partir de quem está com a direita livre. Depois que ele sai, faça a conta de novo.'),
        AULA('O que não dá preferência', `
Muita gente dirige com regras que não existem. **Nada disto** dá a vez a alguém:

- ser o veículo maior ou mais pesado
- vir mais rápido
- ter chegado um pouco antes
- estar na rua mais larga ou mais movimentada
- buzinar ou piscar o farol

Vias largas costumam ter placas dando a preferência a quem está nelas. Aí a placa decide. Sem placa, vale a direita.

> Cuidado: ter a preferência não obriga o outro a parar de verdade. Ele pode estar distraído. Aproxime-se do cruzamento em velocidade **moderada**, pronto para frear, mesmo quando a vez é sua. A lei exige essa prudência de todos.

Deixar de dar a preferência em cruzamento é infração **grave**.
`),
        ORDEM('A ordem das regras', ['Quem vem pela rodovia', 'Quem já está na rotatória', 'Quem vem pela direita'], 'Rodovia, rotatória, direita.'),
        VF('O carro maior tem preferência no cruzamento.', false, 'Tamanho não dá preferência. O maior tem o dever de proteger o menor.'),
        RESUMO(['Teste na ordem: rodovia, rotatória, direita.', 'Na rotatória, passa quem já está dentro.', 'Quem não tem ninguém à direita passa primeiro.', 'Tamanho, pressa e buzina não dão preferência.']),
      ]),
      licao('pref-pedestre', 'Pedestres e ciclistas', 7, [
        AULA('O maior cuida do menor', `
O Código traz uma ideia que vale para todas as situações: os veículos **maiores são responsáveis pela segurança dos menores**, os motorizados pelos não motorizados, e **todos juntos pela do pedestre**.

> Por quê: numa batida, quem é mais pesado machuca e quem é mais leve se machuca. Quem pode causar mais dano tem mais obrigação de evitar.

## O pedestre na faixa
[[A-32b|Faixa de pedestres]]
Na faixa sem semáforo, a prioridade é **do pedestre**. Você para e espera. Onde há semáforo, cada um segue o seu sinal.

Há uma regra que vale nos dois casos: quem **começou** a atravessar tem o direito de **terminar**, mesmo que o sinal tenha mudado.

> Exemplo: o seu sinal abre e um idoso está no último terço da faixa. Você espera. Buzinar ou avançar aos poucos é uma ameaça, e deixar de dar a preferência a ele é gravíssima.

## Ao virar
Quem entra em outra rua dá a vez a quem está **atravessando essa rua**, com ou sem faixa pintada.
`),
        ORDEM('Do mais protegido ao que mais precisa cuidar', ['Pedestre', 'Bicicleta', 'Moto', 'Caminhão'], 'Quanto maior e mais pesado, maior o dever de cuidar.'),
        VF('O sinal está verde para mim: posso avançar com um pedestre no fim da faixa.', false, 'Ele tem o direito de terminar, mesmo que o sinal mude.', 'semaforo:verde'),
        P('Um carro à sua frente parou antes da faixa de pedestres. O que você faz?', 'Paro atrás ou ao lado dele', ['Ultrapasso, a pista está livre', 'Buzino para ele andar', 'Mudo de faixa e sigo'], 'Ele provavelmente parou para alguém que você não vê. Passar por ele pode atropelar essa pessoa.'),
        AULA('Bicicletas', `
A bicicleta é um **veículo**, com lugar na rua. Onde não há ciclovia, ciclofaixa ou acostamento, ela circula na **borda da pista**, no mesmo sentido dos carros, e tem preferência sobre os motorizados.

## Para ultrapassar um ciclista
[[A-30a|Ciclistas na via]]
- reduza a velocidade
- deixe **1,5 metro** de distância lateral
- se não há esse espaço, espere atrás

> Por quê: o ciclista desvia de buracos, tampas e portas que se abrem. Além disso, o vento de um carro rápido desequilibra a bicicleta. O metro e meio é a margem para esse desvio.

São duas infrações diferentes. Passar a menos de 1,5 metro é **média**. Não reduzir a velocidade ao ultrapassar o ciclista é **gravíssima**.

## Quando o ciclista vira pedestre
Quem **desce e empurra** a bicicleta tem os mesmos direitos e deveres de um pedestre. Montado, ele não pode andar na calçada, a não ser onde houver sinalização permitindo.
`),
        ESCREVE('Quantos metros você deixa ao passar por uma bicicleta?', ['1,5', '1,5 m', '1.5', '1,50', '1,5 metro', '1,5 metros', 'um metro e meio'], 'É um metro e meio. Menos que isso é infração média.'),
        VF('A rua é estreita e não dá para deixar 1,5 m do ciclista. Posso passar devagar mesmo assim.', false, 'Sem espaço, você espera atrás até poder ultrapassar com a distância correta.'),
        AULA('Os deveres de quem anda a pé', `
O pedestre tem prioridade, mas também tem regras:

- atravessar na **faixa ou passarela** quando houver uma a até **50 metros**
- sem faixa por perto, cruzar em **linha reta**, no caminho mais curto
- não parar nem demorar no meio da pista
- respeitar o semáforo
- na estrada sem acostamento, andar pela borda, em fila única, **de frente para os carros**

> Por quê: andando de frente para o trânsito, a pessoa vê o carro que se aproxima e consegue sair. De costas, não vê nada.

> Cuidado: o pedestre fora da faixa está errado, mas isso não autoriza ninguém a avançar sobre ele. O seu dever de evitar o atropelamento continua o mesmo.
`),
        P('Você vai virar à direita, e um pedestre atravessa a rua em que você vai entrar. Quem espera?', 'Eu', ['O pedestre', 'Quem estiver mais longe', 'Ninguém'], 'Ao virar, você dá a vez a pedestres e ciclistas.'),
        ESCREVE('O pedestre deve usar a faixa se houver uma a até quantos metros?', ['50', '50 m', '50 metros', 'cinquenta'], 'Até 50 metros de distância, a travessia é pela faixa ou passagem.'),
        RESUMO(['Quanto maior o veículo, maior o dever de cuidar.', 'Quem começou a atravessar termina, mesmo que o sinal mude.', 'Ciclista: reduza e deixe 1,5 m. Sem espaço, espere.', 'Desceu e empurra a bicicleta: é pedestre.', 'Na estrada, o pedestre anda de frente para os carros.']),
      ]),
      licao('pref-emergencia', 'Sirene, trem e garagem', 7, [
        AULA('Ambulância, bombeiros e polícia', `
Veículos de socorro, de bombeiros, de polícia e de fiscalização de trânsito têm **prioridade**, desde que duas condições existam juntas:

- estão em **serviço de urgência**
- estão com os sinais acionados: **sirene e luz**

Sem isso, são veículos comuns, sujeitos às mesmas regras que você.

## O que fazer quando você ouve a sirene
Dê seta, vá para a **direita** e pare, se for preciso. Assim o lado **esquerdo** fica livre.

> Por quê: se cada um escolhesse um lado, a ambulância não teria por onde passar. Com todos indo para a direita, ela já sabe que o caminho é pela esquerda.

> Exemplo: você é o primeiro da fila, no vermelho, com a ambulância atrás. Abra espaço para a direita, devagar. Não atravesse o cruzamento às cegas: quem vem pela outra rua talvez não tenha ouvido a sirene.

O **pedestre** que ouve a sirene espera na calçada.

Não dar passagem é infração **gravíssima**. Aproveitar o caminho e ir atrás dela é **grave**.
`),
        ORDEM('A ambulância vem atrás de você', ['Dar seta para a direita', 'Ir para a direita', 'Parar, se for preciso'], 'Você deixa livre o lado esquerdo.'),
        P('Por que lado a ambulância deve passar?', 'Pela esquerda', ['Pela direita', 'Pela calçada', 'Pelo acostamento'], 'Por isso todos vão para a direita.'),
        VF('Posso seguir atrás da ambulância para fugir do trânsito.', false, 'É infração grave, e perigosa: outros podem fechar a passagem.'),
        P('A ambulância já passou por você. O que é mais prudente antes de voltar à faixa?', 'Ver se não vem outra atrás', ['Acelerar atrás dela', 'Voltar na mesma hora', 'Buzinar para os outros'], 'É comum virem duas ou mais viaturas seguidas.'),
        AULA('Trens e veículos que entram na via', `
## Veículos sobre trilhos
[[A-41|Linha férrea]]
Trem, metrô de superfície, bonde e VLT têm **preferência** sobre os demais, respeitada a sinalização. Eles não desviam e demoram muito para parar.

## Saindo de garagem, posto ou estacionamento
Quem **entra** na via dá a vez a quem já está nela: veículos, ciclistas e também os pedestres da calçada que você vai cruzar.

> Por quê: quem já está na via não tem como prever que você vai surgir de um portão. Quem conhece a manobra é quem a faz.

> Exemplo: você sai de ré da garagem. Antes de cruzar a calçada, pare. Uma criança de bicicleta passa por ali mais rápido que um adulto a pé, e some atrás do muro.

> Cuidado: a calçada é do pedestre até o último centímetro. A guia rebaixada autoriza você a **atravessar** a calçada, e não a parar em cima dela.
`),
        P('Você sai do posto e vem um ciclista pela pista. Quem passa?', 'O ciclista', ['Você', 'Quem buzinar', 'O mais rápido'], 'Quem entra na via dá a vez a quem já está nela.'),
        AULA('Ônibus parado no ponto', `
Ao passar por um ônibus com gente subindo ou descendo, **reduza bastante ou pare**. As pessoas costumam atravessar na frente dele, e nem você as vê, nem elas veem você.

Ultrapassar pela **direita** um ônibus ou veículo escolar parado para embarque é infração **gravíssima**: é por ali que os passageiros descem.

> Exemplo: o ônibus parou e a faixa da esquerda está livre. Você pode passar, mas em velocidade em que consiga parar se um pé aparecer na frente do para-choque dele.
`),
        VF('Um carro de bombeiros sem sirene e sem luz tem a mesma prioridade.', false, 'A prioridade existe em serviço de urgência, com os sinais acionados.'),
        P('O ônibus está parado no ponto. Por que não passar pela direita dele?', 'É onde os passageiros descem', ['A direita é só de ônibus', 'O motorista não veria a seta', 'A pista é mais lenta'], 'Você passaria exatamente entre a porta e a calçada.'),
        RESUMO(['Prioridade só com urgência, sirene e luz.', 'Vá para a direita e deixe a esquerda livre.', 'Trilhos sempre têm preferência.', 'Quem sai da garagem espera todos, inclusive o pedestre.', 'Nunca passe pela direita de um ônibus parado no ponto.']),
      ]),
    ] },
    { titulo: 'Vias e velocidade', sub: 'Os limites que valem quando não há placa.', licoes: [
      licao('vias-cidade', 'Vias da cidade', 6, [
        AULA('Os quatro tipos de rua', `
Nem toda rua serve para a mesma coisa. Umas levam multidões de um lado a outro da cidade, outras existem para você chegar em casa. A lei separa as vias urbanas pelo **papel** delas, e desse papel vem o limite de velocidade quando **não há placa**.

## Trânsito rápido: 80 km/h
Acessos especiais, **sem cruzamentos no mesmo nível**, sem entrada direta de garagens e sem travessia de pedestres. Você entra e sai por alças.

## Arterial: 60 km/h
Liga **regiões** da cidade. Tem cruzamentos, em geral com **semáforo**, e dá acesso a lotes e às outras ruas. É a avenida comum.

> Por quê: quanto menos coisas podem cruzar o seu caminho, maior o limite. Sem pedestre, garagem nem cruzamento, 80 é aceitável. Com crianças e portões, é absurdo.

> Exemplo: uma pista larga, de três faixas, parece rápida. Se tem semáforos e ponto de ônibus, é arterial. O limite sem placa é 60, e não 80.
`),
        VF('Uma via de trânsito rápido pode ter semáforo e travessia de pedestres.', false, 'Se tem semáforo ou cruzamento, já é outro tipo de via.'),
        P('Avenida com semáforos, ligando dois bairros, sem placa. Qual é o limite?', '60 km/h', ['80 km/h', '40 km/h', '30 km/h'], 'É uma arterial.'),
        AULA('Coletora e local', `
## Coletora: 40 km/h
**Coleta** o trânsito das ruas do bairro e o leva até as avenidas, e faz o caminho inverso. É aquela rua do bairro por onde passa o ônibus.

## Local: 30 km/h
Serve só para o **acesso às casas**. Os cruzamentos não têm semáforo. Quase ninguém passa ali sem morar ou visitar alguém.

| Via | Sem placa | Como reconhecer |
|---|---|---|
| Trânsito rápido | 80 | sem cruzamento nem semáforo |
| Arterial | 60 | avenida com semáforos |
| Coletora | 40 | liga o bairro às avenidas |
| Local | 30 | rua de casas |

> Por quê: a velocidade decide se o atropelado sobrevive. A 30 km/h a maioria sobrevive. A 60, a chance de morrer é muito maior.

## Quando há placa
O órgão de trânsito pode fixar limite **maior ou menor** que esses. Se há placa, ela vale. Os números da tabela são para quando não há nenhuma.
`),
        LIGA('Ligue a via ao limite', [['Trânsito rápido', '80 km/h'], ['Arterial', '60 km/h'], ['Coletora', '40 km/h'], ['Local', '30 km/h']], 'Caem de 20 em 20, e a última cai 10: 80, 60, 40, 30.'),
        VF('Se houver placa, ela vale mais que esses limites.', true, 'Os números da lei são para quando não há sinalização.'),
        ESCREVE('Qual é o limite sem placa em uma via coletora, em km/h?', ['40', '40 km/h'], 'Coletora: 40 km/h.'),
        P('Rua de bairro, só com casas, sem semáforo e sem placa. Qual é o limite?', '30 km/h', ['40 km/h', '50 km/h', '60 km/h'], 'É uma via local: 30 km/h.'),
        RESUMO(['Trânsito rápido 80, arterial 60, coletora 40, local 30.', 'Tem semáforo ou cruzamento? Não é via de trânsito rápido.', 'Havendo placa, vale a placa.', 'Quanto mais gente e garagens, menor o limite.']),
      ]),
      licao('vias-rurais', 'Rodovias e estradas', 6, [
        AULA('Rodovia ou estrada', `
Fora da cidade, a lei usa duas palavras com sentidos bem diferentes:

- **Rodovia:** via rural **pavimentada**.
- **Estrada:** via rural **não pavimentada**, de terra ou cascalho.

No dia a dia todo mundo chama tudo de estrada. Na prova, não: a palavra muda a resposta.

## Estrada: 60 km/h para todos
Sem placa, o máximo é **60 km/h**, seja carro, moto ou caminhão.

[[A-29|Cascalho solto]]
> Por quê: na terra o pneu agarra menos, a frenagem é bem mais longa e a poeira esconde quem vem. Sessenta é o teto para dia seco e boa visão.

> Exemplo: um caminhão à sua frente levanta uma nuvem de poeira. Não ultrapasse no escuro. Aumente a distância até enxergar a pista outra vez.
`),
        VF('Estrada e rodovia são a mesma coisa para a lei.', false, 'Rodovia é pavimentada. Estrada é de terra.'),
        AULA('Rodovias: o limite depende da pista e do veículo', `
## Pista simples ou dupla
- **Dupla:** há uma separação física entre os sentidos, como canteiro ou mureta.
- **Simples:** os dois sentidos dividem o mesmo asfalto, separados só pela pintura.

| Sem placa | Carros, caminhonetes e motos | Ônibus, caminhões e outros |
|---|---|---|
| Pista dupla | 110 km/h | 90 km/h |
| Pista simples | 100 km/h | 90 km/h |
| Estrada | 60 km/h | 60 km/h |

> Por quê: na pista simples, um erro coloca você de frente com outro carro. Na dupla, a separação evita a batida frontal, e por isso o limite é maior. O veículo pesado precisa de mais espaço para parar, e fica em 90 nas duas.

> Na prova: para o carro o número muda com a pista. Para o caminhão, não muda: **90 e 90**.
`),
        LIGA('Limite para o carro, sem placa', [['Pista dupla', '110 km/h'], ['Pista simples', '100 km/h'], ['Estrada de terra', '60 km/h']], 'Quanto mais segura a via, maior o limite.'),
        P('Caminhão em rodovia de pista dupla, sem placa. Qual é o máximo?', '90 km/h', ['110 km/h', '100 km/h', '80 km/h'], 'Ônibus e caminhões: 90, nas duas pistas.'),
        AULA('Devagar demais também é perigoso', `
A **velocidade mínima** é a **metade da máxima** da via, respeitadas as condições do trânsito e do clima.

> Exemplo: numa rodovia de 110, a mínima é 55. Um carro a 40, na pista livre, obriga todos a frear ou a ultrapassar.

> Por quê: o que causa muitas batidas é a **diferença** de velocidade. Quem vem a 110 chega em um carro a 40 muito mais depressa do que imagina.

Com chuva forte, neblina, congestionamento ou defeito, você pode e deve andar abaixo disso. Nesse caso, fique na faixa da direita. Se o carro não consegue manter uma velocidade segura, vá para o acostamento e pare.

Atrapalhar o trânsito andando abaixo da mínima, sem motivo, é infração **média**.
`),
        ESCREVE('A máxima é 100 km/h. Qual é a mínima?', ['50', '50 km/h'], 'Metade de 100.'),
        VF('Com neblina forte, posso andar abaixo da velocidade mínima.', true, 'A mínima vale para condições normais. A segurança vem antes.'),
        RESUMO(['Rodovia é asfaltada. Estrada é de terra.', 'Carro: 110 na dupla, 100 na simples. Caminhão: 90 nas duas.', 'Estrada: 60 para todos.', 'Mínima é a metade da máxima, em condições normais.']),
      ]),
    ] },
    { titulo: 'Manobras', sub: 'Ultrapassar, virar e retornar sem susto.', licoes: [
      licao('ultrapassar', 'Como ultrapassar', 6, [
        AULA('Decidir antes de sair', `
Ultrapassar é passar por um veículo mais lento, no mesmo sentido, saindo da sua faixa e voltando a ela. Em pista simples, isso significa andar por alguns segundos **na contramão**. Por isso a decisão vem antes do movimento.

## As quatro perguntas
- **É permitido aqui?** Veja a linha, a placa e o lugar.
- **Vejo longe o bastante?** Precisa haver pista livre até o fim da manobra, com folga.
- **Alguém já está me ultrapassando?** Olhe os espelhos e vire a cabeça.
- **O da frente vai ultrapassar também?** Se ele deu seta, a vez é dele.

Um "não" ou um "não sei" em qualquer delas significa: fique atrás.

> Exemplo: a 80 km/h, um carro que vem de frente, também a 80, se aproxima de você a **160**. São uns 44 metros por segundo. Uma ultrapassagem de 10 segundos pede mais de 400 metros livres.

> Cuidado: não cole na traseira do caminhão para "aproveitar". De perto, ele tapa a sua visão. Um pouco mais atrás, você enxerga a pista e ganha embalo.
`),
        ORDEM('Os passos da ultrapassagem', ['Ver se é permitido e se há espaço', 'Olhar os espelhos e dar seta', 'Passar com distância lateral', 'Dar seta e voltar à faixa'], 'Se um passo falhar, desista e fique atrás.'),
        P('O carro atrás de você já começou a ultrapassar. Você pode sair para ultrapassar também?', 'Não, espero ele passar', ['Sim, se eu for mais rápido', 'Sim, com o farol alto', 'Sim, pela direita'], 'Ele já ocupa ou vai ocupar o espaço.'),
        AULA('A manobra, passo a passo', `
A regra é ultrapassar pela **esquerda**.

- dê seta para a esquerda, com antecedência
- saia e acelere com decisão, deixando **distância lateral**
- espere ver o veículo ultrapassado inteiro no espelho interno
- dê seta para a direita e volte, sem fechar a frente dele

> Por quê: o espelho interno mostra que já há espaço. Quem volta cedo demais corta o outro, que freia de susto.

## A exceção pela direita
Você pode passar pela **direita** em um caso: o veículo da frente está na esquerda, **sinalizou que vai virar à esquerda**, e há espaço. Fora disso, ultrapassar pela direita é infração.

> Por quê: ninguém espera ser passado por ali. O motorista pode ir para a direita sem olhar, e o ponto cego desse lado é maior.

Desistir no meio também é uma manobra segura: freie, volte para trás dele e tente mais adiante. **Forçar passagem** entre veículos que vêm em sentidos opostos é gravíssima, com multa por **10** e suspensão.
`),
        VF('Se o carro da frente é lento, posso passar pela direita.', false, 'Só se ele estiver sinalizando que vai à esquerda.'),
        P('No meio da ultrapassagem, você percebe que o espaço não vai dar. O que faz?', 'Freio e volto para trás dele', ['Acelero até o fim', 'Pisco o farol para o outro', 'Vou para o acostamento contrário'], 'Desistir é sempre uma opção. O outro pode não conseguir parar.'),
        AULA('Quando você é o ultrapassado', `
Você também tem deveres:

- se está na **faixa da esquerda**, vá para a direita
- se está nas outras, **fique nela**
- nos dois casos, **não acelere**

> Por quê: ao acelerar, você prolonga o tempo do outro na contramão. Se houver batida de frente, os destroços podem atingir você.

Veículos lentos em fila devem deixar **espaço entre si**, para que os outros possam se encaixar.

> Exemplo: alguém ultrapassa você de forma imprudente e vem um carro de frente. Alivie o acelerador e abra espaço. Ter razão não adianta. Ajudar o outro a voltar protege todos, inclusive você.
`),
        P('Alguém está ultrapassando você. O que é errado fazer?', 'Acelerar', ['Manter a velocidade', 'Ficar à direita', 'Facilitar a passagem'], 'Acelerar prende o outro na contramão.'),
        RESUMO(['Confira: é permitido, vejo longe, ninguém me ultrapassa, o da frente não vai sair.', 'Pela esquerda, com seta e distância lateral.', 'Pela direita, só se o da frente sinalizou que vai virar à esquerda.', 'Sendo ultrapassado, não acelere.', 'Na dúvida, fique atrás.']),
      ]),
      licao('onde-nao', 'Onde é proibido ultrapassar', 6, [
        AULA('Onde falta visão ou espaço', `
A lei proíbe a ultrapassagem, em pista de mão dupla, em lugares que têm algo em comum: neles, um imprevisto não tem saída.

## Falta visão
[[A-1b|Curva]] [[A-20b|Subida]]
**Curvas** e **subidas sem visibilidade**. Você não vê quem vem, e o outro não vê você. Quando os dois se enxergam, não dá mais tempo.

## Falta espaço
[[A-22|Ponte estreita]]
**Pontes, viadutos e túneis.** Se algo der errado, não existe acostamento para escapar.

> Exceção: em curvas, subidas e pontes, a ultrapassagem pode ser liberada quando há **sinalização que a permita**, como linha seccionada do seu lado.

> Exemplo: você está atrás de um caminhão a 30 km/h numa subida de 2 quilômetros. Esperar custa uns 2 ou 3 minutos. É o preço de não apostar a vida no que há depois do topo.
`),
        P('Você está em uma ponte de mão dupla, atrás de um carro lento. O que faz?', 'Espero a ponte acabar', ['Passo rápido', 'Passo pela direita', 'Buzino até ele sair'], 'Na ponte não há para onde fugir.', 'A-22'),
        QUAL('Depois de qual destas placas a ultrapassagem é mais perigosa?', ['S-4', 'A-1b', 'destino'], 'A-1b', 'Na curva você não vê quem vem. As outras são só informação.'),
        P('Subida, mão dupla, sem ver o outro lado. O caminhão está a 30 km/h. O que você faz?', 'Fico atrás até ter visão', ['Passo rápido', 'Passo buzinando', 'Passo pelo acostamento'], 'Alguns minutos não valem uma batida de frente.'),
        AULA('Onde alguém pode cruzar', `
[[A-39|Passagem de nível]] [[A-32b|Faixa de pedestres]] [[A-6|Cruzamento]]

- **Passagem de nível:** o trem pode vir, e você ficaria sobre os trilhos ao lado de outro carro.
- **Faixa de pedestres:** quem está à frente pode ter parado para alguém que você não vê.
- **Cruzamentos e arredores:** alguém pode entrar na via ou o da frente pode virar.

> Cuidado: um carro **parado ou devagar** antes da faixa de pedestres é um sinal, e não um convite. Atrás dele pode haver uma criança atravessando.

## A linha amarela contínua
[[linha:cont|Proibido]]
Ela resume tudo isso: a engenharia já estudou o trecho e concluiu que não há segurança. Vale mesmo quando parece livre.
`),
        P('O carro da frente reduz antes de uma faixa de pedestres. Por que não ultrapassar?', 'Pode haver alguém atravessando', ['Ele pode estar sem combustível', 'A faixa escorrega muito', 'Só ônibus passam ali'], 'O carro tapa a sua visão do pedestre.'),
        AULA('Acostamento e fila parada', `
O **acostamento** serve para parar em emergência e, onde não há lugar próprio, para pedestres e ciclistas. Não é faixa de rodagem.

Ultrapassar por ele é infração **gravíssima, com multa por 5**. Em caso de repetição dentro de 12 meses, a multa dobra.

> Por quê: ali pode haver um carro quebrado, uma família trocando pneu, um ciclista. Quem anda no acostamento também bloqueia a ambulância que tenta chegar ao acidente que causou a fila.

Passar à frente de veículos **parados em fila** por causa de semáforo, cancela, bloqueio ou obstáculo também é infração, **grave**.
`),
        VF('Com a pista parada, posso ultrapassar pelo acostamento.', false, 'Ele é para emergências, pedestres e bicicletas.'),
        LIGA('Por que não ultrapassar?', [['Curva', 'Não vejo quem vem'], ['Ponte', 'Falta espaço'], ['Faixa de pedestres', 'Alguém pode atravessar']], 'Cada proibição tem um motivo.'),
        RESUMO(['Não ultrapasse em curva, subida sem visão, ponte, viaduto e túnel.', 'Nem em faixa de pedestres, cruzamento e passagem de nível.', 'Amarela contínua do seu lado: proibido, mesmo livre.', 'Acostamento não é pista: gravíssima, vezes 5.']),
      ]),
      licao('converter', 'Virar e retornar', 6, [
        AULA('Avisar e se posicionar', `
Toda mudança de direção tem três partes, nesta ordem: **avisar, posicionar-se e executar**.

## Avisar
A **seta** é obrigatória para virar, retornar, mudar de faixa, sair do acostamento e estacionar. Ligue **antes** de começar, para o outro ter tempo de reagir. Não usar é infração **grave**.

> Por quê: a seta não serve para informar o que você está fazendo, e sim o que **vai fazer**. Ligada junto com o volante, ela não ajuda ninguém.

## Posicionar-se
| Você vai | Fique |
|---|---|
| À direita | junto à borda direita |
| À esquerda, em mão dupla | junto à linha do centro |
| À esquerda, em mão única | junto à borda esquerda |

> Exemplo: quem vira à direita saindo do meio da pista abre um espaço do lado. Uma moto ou bicicleta entra por ali, e você a fecha na curva. Junto à borda, esse espaço não existe.
`),
        VF('Se não há ninguém por perto, posso virar sem dar seta.', false, 'A seta é obrigatória. Pode haver alguém que você não viu.'),
        LIGA('Onde você se posiciona?', [['Vou à direita', 'Borda direita'], ['Vou à esquerda, mão dupla', 'Perto do centro'], ['Vou à esquerda, mão única', 'Borda esquerda']], 'Fique do lado para onde você vai.'),
        AULA('Quem passa antes de você', `
Ao virar, você cruza o caminho de outras pessoas. Por isso dá a vez a:

- **pedestres** que atravessam a rua em que você vai entrar
- **ciclistas**
- veículos que vêm **no sentido contrário**, quando a via é de mão dupla

[[cruz:A baixo esquerda, B cima baixo|A espera B passar]]

> Por quê: quem segue reto mantém o caminho, é previsível. Quem vira é que cria o conflito, e então espera.

> Cuidado: esperando para virar à esquerda, deixe as rodas **retas**. Se alguém bater atrás, com as rodas viradas você é jogado para a pista contrária.

## Em rodovia com acostamento
Se não há um local próprio para virar à esquerda ou retornar, **não pare no meio da pista**. Vá para o acostamento da **direita**, espere e cruze quando os dois sentidos estiverem livres.
`),
        P('Você vai virar à esquerda e vem um carro de frente. Quem passa?', 'O carro que vem de frente', ['Você, porque deu seta', 'Quem chegar antes', 'O maior'], 'Quem vira à esquerda cruza a pista do outro, então espera.', 'cruz:A baixo esquerda, B cima baixo'),
        P('Rodovia com acostamento, sem lugar próprio para virar à esquerda. Onde você espera?', 'No acostamento da direita', ['No centro da pista', 'Na faixa da esquerda', 'Na contramão'], 'Parado no meio da pista, você depende de todos perceberem a tempo.'),
        AULA('Retorno e marcha à ré', `
## Retorno
Na cidade, retorne nos locais **sinalizados** para isso ou em outros que ofereçam segurança. É proibido onde a placa proíbe e também em **curvas, subidas, descidas, pontes, viadutos e túneis**, além de passar por cima de calçadas, ilhas e faixas de pedestres. Retorno irregular é **gravíssima**.

[[R-5a|Proibido retornar]]

## Marcha à ré
Só para **pequenas manobras**, como estacionar ou sair de uma vaga. Andar de ré um trecho da via é infração **grave**.

> Exemplo: você passou da saída da rodovia por 50 metros. Voltar de ré parece rápido, mas quem vem a 110 não espera um carro andando ao contrário. A próxima saída custa alguns quilômetros.
`),
        VF('Perdi a saída da rodovia: posso dar ré até ela.', false, 'Siga até a próxima saída ou retorno. A ré serve só para pequenas manobras.'),
        RESUMO(['Seta antes de começar a manobra, sempre.', 'Posicione-se do lado para onde vai virar.', 'Pedestres, ciclistas e quem vem de frente passam antes.', 'Em rodovia, espere no acostamento da direita.', 'Ré só para pequenas manobras.']),
      ]),
    ] },
    { titulo: 'Parar, luzes e buzina', sub: 'O que parece detalhe e cai na prova.', licoes: [
      licao('parar', 'Parar ou estacionar', 6, [
        AULA('Parar não é estacionar', `
No dia a dia as palavras se misturam. Na lei, não:

- **Parada:** imobilizar o veículo **só pelo tempo** necessário para alguém subir ou descer.
- **Estacionamento:** imobilizar por **mais tempo** que isso.

O que decide é o tempo e o motivo. **Não importa** se o motor está ligado, se o pisca-alerta está aceso ou se você continua ao volante.

> Exemplo: você encosta, seu filho desce e você sai. Parou. Você encosta e espera o seu filho comprar um lanche. Estacionou.

**Carga e descarga** é tratada como estacionamento, mesmo que seja rápida.

> Por quê: há lugares em que uma parada de segundos não atrapalha, mas um carro ali por dez minutos trava a rua. A lei libera a primeira e proíbe o segundo.
`),
        P('Você espera a sua mãe sair da farmácia, dentro do carro ligado. Isso é:', 'estacionar', ['parar', 'uma emergência', 'permitido em qualquer lugar'], 'Você passou do tempo de embarque. Ficar ao volante não muda nada.'),
        AULA('Onde é proibido', `
[[R-6a|Proibido estacionar]]
Mesmo sem placa, não estacione:

| Lugar | Infração |
|---|---|
| a menos de 5 m da esquina | média |
| em frente a garagem | média |
| junto a hidrante | média |
| em ponto de ônibus sinalizado | média |
| calçada, faixa de pedestres, ciclovia | grave |
| fila dupla | grave |
| ponte, viaduto e túnel | grave |
| vaga reservada sem credencial | gravíssima |

Na maioria desses casos, o veículo é **removido**.

> Por quê os 5 metros: um carro parado na esquina tapa a visão. Quem vai cruzar precisa avançar até o meio da rua para enxergar.

> Cuidado: em rodovia, estacionar na **pista** é gravíssima. Se o carro quebrar, leve-o para fora da pista e sinalize na hora.
`),
        ESCREVE('A quantos metros da esquina, no mínimo?', ['5', '5 m', '5 metros', 'cinco'], 'Cinco metros.'),
        VF('Posso estacionar na calçada, se sobrar espaço para o pedestre.', false, 'A calçada é do pedestre. É infração grave, com remoção do veículo.'),
        P('Você estacionou a 3 metros da esquina. Que problema isso causa?', 'Tapa a visão de quem vai cruzar', ['Gasta mais combustível', 'Atrapalha só a garagem', 'Nenhum, se for rápido'], 'O mínimo é 5 metros. É infração média, com remoção.'),
        AULA('Do jeito certo', `
- estacione no **sentido do trânsito**, paralelo e junto à guia, a menos de 50 centímetros dela
- **motos** ficam em posição **perpendicular** à guia, salvo sinalização diferente
- em via com acostamento, fique **fora da pista**
- em ladeira, puxe o freio, engate uma marcha e vire as rodas para a guia

## Na hora de descer
Passageiros sobem e descem pelo lado da **calçada**. A exceção é o motorista.

Antes de abrir a porta, olhe o espelho e vire a cabeça. A lei proíbe abrir a porta sem se certificar de que não há perigo para você e para os outros.

> Exemplo: experimente abrir a porta do motorista com a mão **direita**. O corpo gira sozinho e os seus olhos vão para trás, onde pode estar vindo uma bicicleta.
`),
        P('Antes de abrir a porta, você:', 'olha o espelho e para trás', ['abre rápido', 'buzina', 'liga a seta'], 'Um ciclista ou uma moto pode bater na porta.'),
        RESUMO(['Parar é o tempo de subir ou descer. O resto é estacionar.', 'A 5 metros ou mais da esquina.', 'Calçada, faixa, fila dupla e ponte: grave.', 'Moto estaciona perpendicular à guia.', 'Olhe antes de abrir a porta.']),
      ]),
      licao('luzes-buzina', 'Luzes e buzina', 6, [
        AULA('Farol baixo: quando é obrigatório', `
A luz baixa tem duas funções: **ver** e **ser visto**. A segunda é a que as pessoas esquecem.

Use a luz baixa:

- **à noite**, sempre, mesmo com a rua iluminada
- **de dia, em túnel**, iluminado ou não
- **de dia, com chuva, neblina ou cerração**
- **de dia, em rodovia de pista simples** fora da cidade, se o carro não tem a luz de rodagem diurna (DRL)

**Motos, motonetas e ciclomotores** usam luz baixa **de dia e de noite**, em qualquer lugar. O mesmo vale para ônibus de linha em faixa própria.

> Por quê: na pista simples, um carro cinza sob o sol se confunde com o asfalto. Aceso, ele é percebido muito antes por quem pensa em ultrapassar.

> Cuidado: a lanterna, aquela luz fraca, **não substitui** o farol baixo. Ela serve para o veículo parado em embarque ou descarga à noite.

Rodar sem luz baixa quando ela é obrigatória é infração **média**.
`),
        VF('Em um túnel iluminado, de dia, a luz baixa é dispensada.', false, 'Em túnel, luz baixa sempre, com ou sem iluminação.'),
        P('Meio-dia, sol forte, na cidade. A moto precisa de luz acesa?', 'Sim, a luz baixa', ['Não, é dia claro', 'Só a lanterna', 'Só em rodovia'], 'Moto: luz baixa de dia e de noite.'),
        AULA('Luz alta e pisca-alerta', `
## Luz alta
Use só em via **sem iluminação** e sem ninguém por perto. Baixe ao **cruzar** com outro veículo e ao **seguir** alguém, porque ela cega também pelo espelho.

Piscar entre alta e baixa é permitido em duas situações: avisar o da frente que você quer **ultrapassar** e alertar quem vem de frente sobre um **perigo**.

> Por quê: depois de ofuscado, o olho leva alguns segundos para se recuperar. A 80 km/h, são dezenas de metros dirigidos quase às cegas.

> Cuidado: na neblina, a luz alta piora tudo. Ela bate nas gotas e volta para os seus olhos como uma parede branca.

## Pisca-alerta
Serve para veículo **imobilizado**, em **emergência**, ou onde a sinalização mandar. Não é para rodar na chuva.

> Exemplo: chove forte e o carro da frente anda com o alerta ligado. Você não sabe se ele está parado, se quebrou ou se vai virar, porque a seta some no meio das piscadas.
`),
        LIGA('Que luz usar?', [['Rua sem iluminação, vazia', 'Alta'], ['Chuva de dia', 'Baixa'], ['Carro quebrado na pista', 'Pisca-alerta']], 'Na neblina também é a baixa. A alta reflete nas gotas e piora a visão.'),
        P('Chove forte e você segue rodando. Que luz usa?', 'Luz baixa', ['Pisca-alerta', 'Luz alta', 'Só a lanterna'], 'Com o pisca-alerta ligado, ninguém vê a sua seta.'),
        AULA('Buzina', `
A lei só admite o **toque breve**, em duas situações:

- em qualquer lugar, para dar um aviso que **evite um acidente**
- **fora** da área urbana, para avisar que vai ultrapassar

Não use:

- para reclamar, apressar ou cumprimentar
- **entre 22h e 6h**
- onde houver a placa de proibição

[[R-20|Proibido buzinar]]

> Por quê: quando todo mundo buzina por qualquer coisa, o som deixa de significar perigo, e ninguém reage quando é sério.

> Exemplo: um carro começa a dar ré sem ver você. Um toque curto resolve: esse é o uso correto. Dez segundos de buzina porque o sinal abriu é infração **leve**.
`),
        VF('Posso buzinar para apressar quem demorou a sair no verde.', false, 'Buzina avisa de perigo. Uso indevido é infração leve.'),
        P('Qual destes é o uso correto da buzina na cidade?', 'Toque curto para evitar uma batida', ['Avisar que cheguei à casa de alguém', 'Apressar quem demora no verde', 'Agradecer uma gentileza'], 'Na cidade, buzina serve apenas para evitar um acidente.'),
        RESUMO(['Baixa: à noite, em túnel, chuva, neblina e, de dia, em rodovia de pista simples sem DRL.', 'Moto: luz baixa sempre.', 'Alta: só sem iluminação e sem ninguém perto.', 'Pisca-alerta é para veículo parado.', 'Buzina: toque breve, para evitar acidente.']),
      ]),
    ] },
    { titulo: 'Pessoas no veículo', sub: 'Cinto, crianças e moto.', licoes: [
      licao('cinto', 'Cinto e crianças', 7, [
        AULA('Por que o cinto salva', `
Numa batida a 60 km/h, o carro para em uma fração de segundo. O seu corpo não: ele continua a 60 até encontrar alguma coisa. Pode ser o cinto. Sem ele, é o volante, o para-brisa ou o banco da frente.

O cinto é obrigatório para **motorista e todos os passageiros**, na frente e atrás, em **qualquer via**. Não usar é infração **grave**, e o veículo fica retido até a pessoa colocar.

> Por quê atrás também: o passageiro solto vira um peso lançado contra quem está na frente. Ele fere a si mesmo e pode matar quem estava com o cinto.

## O jeito certo
- a faixa de baixo passa pelos **ossos do quadril**, nunca pela barriga
- a faixa de cima cruza o **peito e o meio do ombro**
- sem folga, sem torcer e nunca debaixo do braço
- cada cinto serve para **uma** pessoa

> Cuidado: a **gestante** também usa. A faixa de baixo fica **abaixo** da barriga, sobre o quadril, e a de cima passa entre os seios e ao lado da barriga.
`),
        VF('No banco de trás, dentro da cidade, o cinto é opcional.', false, 'É obrigatório. Sem ele, quem vai atrás é jogado contra quem vai na frente.'),
        AULA('Crianças: a regra dos 10 anos e 1,45 m', `
Quem tem **menos de 10 anos e ainda não chegou a 1,45 m** viaja no **banco de trás**, no equipamento adequado para idade, peso e altura.

| Idade | Equipamento |
|---|---|
| até 1 ano, ou até 13 kg | bebê conforto, de costas |
| de 1 a 4 anos, ou de 9 a 18 kg | cadeirinha |
| de 4 a 7 anos e meio, ou de 15 a 36 kg e até 1,45 m | assento de elevação |
| de 7 anos e meio a 10 anos | cinto do carro, atrás |

> Por quê o bebê vai de costas: a cabeça dele é pesada e o pescoço, fraco. De costas para o movimento, o encosto inteiro segura o corpo na freada.

> Por quê o assento de elevação: sem ele, o cinto do adulto passa pelo pescoço e pela barriga da criança. O assento levanta o corpo até o cinto ficar no lugar certo.
`),
        ESCREVE('Até que idade a criança com menos de 1,45 m vai atrás? Antes de completar...', ['10', '10 anos', 'dez'], 'Antes dos dez anos, com menos de 1,45 m: banco de trás.'),
        VF('O bebê conforto fica virado para a frente do carro.', false, 'Ele fica de costas para o movimento. Assim protege o pescoço do bebê.'),
        ORDEM('Do mais novo ao mais velho', ['Bebê conforto', 'Cadeirinha', 'Assento de elevação', 'Cinto do carro'], 'Depois dos 7 anos e meio, o cinto do carro, ainda no banco de trás.'),
        P('Uma criança de 3 anos e 14 kg usa o quê?', 'Cadeirinha', ['Bebê conforto', 'Assento de elevação', 'Só o cinto'], 'De 1 a 4 anos: cadeirinha.'),
        P('Uma criança de 9 anos tem 1,48 m. Onde ela pode ir?', 'Na frente ou atrás, com cinto', ['Só atrás, na cadeirinha', 'Só atrás, no assento de elevação', 'Na frente, sem cinto'], 'Quem já alcançou 1,45 m sai da regra do banco de trás. O cinto continua obrigatório.'),
        AULA('Quando a criança pode ir na frente', `
O Contran prevê algumas exceções para menores de 10 anos no banco da frente, **sempre com o equipamento adequado**:

- o veículo **só tem** banco dianteiro, como algumas picapes
- há **mais crianças** menores de 10 anos do que lugares atrás
- o banco de trás só tem cinto de **dois pontos**, sem a faixa do peito
- a criança já tem **1,45 m**

> Cuidado: com airbag, o bebê conforto **de costas** nunca vai na frente. A bolsa abre com força enorme bem atrás da cabeça do bebê.

Transportar criança sem respeitar essas normas é infração **gravíssima**, e o veículo fica retido até corrigir.

> Exemplo: "É só até a esquina, vai no colo". Numa batida a 40 km/h, um bebê de 10 quilos é puxado com a força de centenas de quilos. Nenhum braço segura.
`),
        VF('Levar a criança no colo, por um trajeto curto, é seguro.', false, 'Em uma batida, ninguém consegue segurar. É infração gravíssima.'),
        RESUMO(['Cinto para todos, na frente e atrás, em qualquer via.', 'Faixa de baixo no quadril, de cima no ombro e no peito.', 'Menos de 10 anos e menos de 1,45 m: banco de trás.', 'Bebê conforto, cadeirinha, assento de elevação, cinto.', 'Bebê de costas nunca na frente de um airbag.']),
      ]),
      licao('moto', 'Regras da moto', 6, [
        AULA('Capacete e roupa', `
[[R-37|Placa de motos proibidas]]
Quem anda de moto não tem lataria, cinto nem airbag. A proteção é o que está vestindo.

## Capacete
Obrigatório para **condutor e passageiro**, em qualquer trajeto. Tem de estar **preso ao queixo**, com **viseira abaixada** ou óculos de proteção próprios. Óculos escuros comuns não servem.

- **Sem capacete:** gravíssima, com **suspensão** do direito de dirigir. Vale também se quem está sem é o passageiro.
- **Com capacete, sem viseira nem óculos:** média.

> Por quê a viseira: a 60 km/h, um inseto ou uma pedrinha no olho faz você fechar os olhos e largar o controle.

> Exemplo: o capacete solto no cotovelo ou sem a fivela presa conta como não usar. Na queda, ele sai da cabeça antes do impacto.
`),
        VF('Sem capacete, a multa é leve, porque só eu corro risco.', false, 'É gravíssima e suspende o direito de dirigir.'),
        P('O passageiro da moto está sem capacete. Quem é punido?', 'O condutor', ['Só o passageiro', 'Ninguém', 'O dono da loja'], 'Transportar passageiro sem capacete é infração gravíssima do condutor, com suspensão.'),
        AULA('Quem pode ir e como', `
## O passageiro
Senta no **banco próprio**, atrás do condutor, com os pés nos apoios, e acompanha o corpo da moto nas curvas. Ir de lado ou inclinar para o outro lado desequilibra.

## Criança
É proibido levar **menor de 10 anos** ou criança que não consiga cuidar da própria segurança. É gravíssima, com suspensão.

> Por quê: além de ficar com os pés soltos, a criança pequena não tem força para se segurar numa freada.

## O condutor
- **duas mãos** no guidão, a não ser para sinalizar ou acionar comandos
- **luz baixa** acesa de dia e de noite
- nada de malabarismo ou andar em uma roda: gravíssima, com suspensão
- não rebocar outro veículo nem carregar carga incompatível
`),
        ESCREVE('A partir de que idade alguém pode ir na garupa?', ['10', '10 anos', 'dez'], 'Dez anos.'),
        AULA('Ciclomotor e posição na via', `
## Ciclomotor
É o veículo de duas ou três rodas com até **50 cilindradas**, ou elétrico equivalente, e velocidade máxima de fábrica de **50 km/h**. Exige **ACC** ou categoria **A**, além de capacete.

Ele anda pela **direita**, de preferência no centro da faixa mais à direita. É proibido em **vias de trânsito rápido** e em calçadas.

## Onde a moto deve ficar
Use a **faixa inteira**, como um carro. Fique onde o motorista da frente vê você pelos espelhos.

Andar entre as filas é o maior risco do motociclista: um carro muda de faixa, uma porta abre, um pedestre surge. Se o trânsito está parado e você passar, vá **bem devagar**, pronto para frear.

> Exemplo: numa fila parada, a 50 km/h, você percorre 14 metros por segundo. Uma porta abre a 5 metros. Você nem chega ao freio.
`),
        P('Quem pode pilotar um ciclomotor?', 'Quem tem ACC ou categoria A', ['Qualquer maior de 16', 'Quem tem categoria B', 'Quem usa capacete'], 'Capacete é obrigatório, mas a habilitação também.'),
        P('Você é o passageiro da moto. Como vai?', 'Pés nos apoios, seguro firme', ['Pés soltos, para equilibrar', 'De lado no banco', 'Em pé nos apoios'], 'O corpo acompanha a moto nas curvas.'),
        RESUMO(['Capacete preso e viseira abaixada, para os dois.', 'Sem capacete: gravíssima e suspensão.', 'Garupa só a partir de 10 anos.', 'Luz baixa sempre acesa.', 'Ciclomotor: ACC ou A, e longe da via de trânsito rápido.']),
      ]),
    ] },
  ],
}
