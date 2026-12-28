// Curso 4: infrações, penalidades, crimes e habilitação. Conferido com o CTB, arts. 140 a 160 e 161 a 312.
import { AULA, RESUMO, P, VF, LIGA, ORDEM, ESCREVE, licao } from '../atalhos.js'
export default {
  id: 'infracoes', titulo: 'Infrações e habilitação', sub: 'O que cada erro custa e como manter a CNH.', guia: 'vera', fala: 'Leio o Código para você não precisar. Vamos aos números.', cor: '#FFC445',
  unidades: [
    { titulo: 'Pontos e suspensão', sub: 'Os números que mais caem na prova.', licoes: [
      licao('pontos', 'Quatro tamanhos de infração', 6, [
        AULA('Quatro tamanhos de infração', `
Desobedecer a qualquer regra do Código é uma **infração**. A lei separa as infrações pelo **risco** que elas causam, em quatro tamanhos. O tamanho define duas coisas: quantos pontos vão para a sua CNH e quanto custa a multa.

| Infração | Pontos | Multa |
|---|---|---|
| Leve | 3 | R$ 88,38 |
| Média | 4 | R$ 130,16 |
| Grave | 5 | R$ 195,23 |
| Gravíssima | 7 | R$ 293,47 |

> Na prova: decore a coluna do meio. Sobe de um em um, **3, 4, 5**, e no fim **pula para 7**. O 6 não existe.

> Exemplo: no mesmo dia, você buzinou sem motivo (leve, 3) e não deu seta (grave, 5). São duas infrações, com duas multas e **8 pontos**. Uma não apaga a outra.
`),
        LIGA('Ligue aos pontos', [['Leve', '3'], ['Média', '4'], ['Grave', '5'], ['Gravíssima', '7']], 'Três, quatro, cinco e sete. O seis não existe.'),
        ESCREVE('Quantos pontos vale uma infração grave?', ['5', 'cinco', '5 pontos'], 'Grave: 5 pontos.'),
        AULA('Multa multiplicada', `
Algumas **gravíssimas** são tão perigosas que a multa é multiplicada. É o chamado fator multiplicador.

| Vezes | Valor aproximado |
|---|---|
| 2 | R$ 586,94 |
| 3 | R$ 880,41 |
| 5 | R$ 1.467,35 |
| 10 | R$ 2.934,70 |

> Cuidado: o que multiplica é o **dinheiro**, e não os pontos. Dirigir alcoolizado custa dez vezes mais, mas continua somando **7 pontos**.

Só gravíssimas podem ser multiplicadas. Leves, médias e graves têm sempre o valor da tabela.
`),
        P('Qual delas pode ter a multa multiplicada?', 'Gravíssima', ['Leve', 'Média', 'Grave'], 'Nas mais perigosas, o valor é multiplicado por 2, 3, 5, 10 ou mais.'),
        P('Uma gravíssima com multa multiplicada por 5 soma quantos pontos?', '7', ['35', '5', '12'], 'O multiplicador vale para o valor da multa. Os pontos continuam sendo 7.'),
        AULA('Quando os pontos somem e a advertência', `
## 12 meses
Os pontos contam para a suspensão durante **12 meses**, a partir da data da infração. Depois saem da soma. Cada infração tem o seu próprio prazo: elas não somem todas juntas.

> Exemplo: uma infração em março e outra em outubro. Em abril do ano seguinte, a de março já saiu da conta e a de outubro continua.

## Advertência por escrito
Em vez da multa, vem um **aviso por escrito** quando as duas condições existem:

- a infração é **leve ou média**
- você não cometeu **nenhuma outra** nos últimos 12 meses

> Por quê: a ideia é educar quem costuma acertar e guardar o castigo para quem repete.

Quem passa 12 meses sem infração também entra no **Registro Nacional Positivo de Condutores**, um cadastro de bons motoristas que pode dar benefícios.
`),
        VF('Uma leve e uma média, juntas, somam 7 pontos.', true, 'Três mais quatro.'),
        P('Você não teve infração em 12 meses e cometeu uma média. O que recebe?', 'Advertência por escrito', ['Suspensão', 'Cassação', 'Multa em dobro'], 'É um aviso, para quem costuma respeitar as regras.'),
        VF('Cometi uma infração grave, a primeira em 12 meses. Recebo só uma advertência.', false, 'A advertência vale apenas para leves e médias.'),
        RESUMO(['Leve 3, média 4, grave 5, gravíssima 7.', 'O multiplicador aumenta a multa, não os pontos.', 'Os pontos contam por 12 meses, cada infração no seu prazo.', 'Advertência: leve ou média, sem outra infração em 12 meses.']),
      ]),
      licao('suspensao', 'Suspensão e cassação', 6, [
        AULA('Suspensão por pontos', `
Quem acumula pontos demais em **12 meses** perde por um tempo o direito de dirigir. O limite depende de quantas **gravíssimas** há na soma:

| Gravíssimas em 12 meses | Limite |
|---|---|
| Nenhuma | 40 pontos |
| Uma | 30 pontos |
| Duas ou mais | 20 pontos |

> Por quê: a lei separa quem comete vários erros pequenos de quem põe os outros em risco. Quanto mais grave o que você fez, menos tolerância recebe.

> Exemplo: Ana tem 32 pontos, todos de médias e graves. Não será suspensa, porque o limite dela é 40. Bruno tem 24 pontos, com duas gravíssimas. Será suspenso: o limite dele é 20.

## Quem dirige por profissão
Para quem tem na CNH a observação **EAR** (exerce atividade remunerada), o limite é **40 pontos** em qualquer caso. Ao chegar a **30**, pode fazer um curso preventivo de reciclagem e zerar a contagem.

O prazo da suspensão por pontos vai de **6 meses a 1 ano**. Na repetição dentro de 12 meses, de 8 meses a 2 anos.
`),
        LIGA('Ligue ao limite', [['Nenhuma gravíssima', '40 pontos'], ['Uma gravíssima', '30 pontos'], ['Duas ou mais', '20 pontos']], 'Quanto mais grave o que você fez, menor o limite.'),
        P('Em 12 meses: 32 pontos, com uma gravíssima. O que acontece?', 'Suspensão do direito de dirigir', ['Nada, o limite é 40', 'Só uma advertência', 'Prisão'], 'Com uma gravíssima, o limite é 30.'),
        P('Carlos tem 22 pontos em 12 meses e duas gravíssimas. O que acontece?', 'É suspenso, o limite é 20', ['Nada, o limite é 40', 'Nada, o limite é 30', 'Recebe advertência'], 'Com duas ou mais gravíssimas, bastam 20 pontos.'),
        AULA('Suspensão direta', `
Algumas infrações suspendem **sozinhas**, na primeira vez, sem depender da soma:

- dirigir sob efeito de **álcool** ou outra droga, ou recusar o teste
- **racha** e manobras perigosas
- passar de **50%** acima do limite de velocidade
- **forçar passagem** em ultrapassagem
- **moto** sem capacete ou com criança menor de 10 anos
- envolver-se em acidente com vítima e **não socorrer**
- ameaçar pedestres ou outros veículos com o carro

O prazo costuma ir de **2 a 8 meses**. No caso do álcool, a lei fixa **12 meses**.

> Por quê: não faz sentido esperar alguém somar pontos quando uma única atitude já mostra um risco de morte.

## O que é preciso para voltar
Cumprir o prazo e fazer o **curso de reciclagem**. Só depois a CNH volta a valer. Antes de ser suspenso, o motorista tem direito a **defesa** num processo.
`),
        VF('Só se perde o direito de dirigir somando pontos.', false, 'Uma única infração com suspensão direta já basta.'),
        AULA('Cassação', `
Suspensão é uma pausa. **Cassação** é perder a CNH.

Ela acontece quando a pessoa:

- **dirige durante a suspensão**
- repete, em 12 meses, certas infrações muito graves, como álcool, racha ou entregar o carro a quem não pode dirigir
- é **condenada** pela Justiça por crime de trânsito

Só depois de **2 anos** ela pode pedir a reabilitação, fazendo de novo **todos os exames**.

| | Suspensão | Cassação |
|---|---|---|
| Duração | meses | pelo menos 2 anos |
| Para voltar | reciclagem | refazer os exames |

> Exemplo: a CNH de Paulo está suspensa por 6 meses. No quarto mês, ele pega o carro "só para ir ao mercado" e é parado. Leva multa por 3 e perde a CNH por 2 anos.
`),
        LIGA('Qual é qual?', [['Suspensão', 'Temporária, com reciclagem'], ['Cassação', 'Perde a CNH por 2 anos'], ['Advertência', 'Aviso por escrito']], 'Do mais leve ao mais pesado: advertência, suspensão, cassação.'),
        RESUMO(['Limite: 40 sem gravíssima, 30 com uma, 20 com duas ou mais.', 'Atividade remunerada: 40 sempre.', 'Álcool, racha, mais de 50% e moto sem capacete suspendem na hora.', 'Suspenso volta com reciclagem.', 'Dirigiu suspenso: cassação, 2 anos e todos os exames de novo.']),
      ]),
      licao('velocidade', 'Excesso de velocidade', 5, [
        AULA('A conta é em porcentagem', `
Passar 20 km/h do limite não é sempre a mesma infração. A lei olha a **porcentagem** do excesso, porque 20 km/h a mais numa rua de 40 é muito pior que numa rodovia de 110.

| Quanto acima do limite | Infração |
|---|---|
| até 20% | média |
| mais de 20% até 50% | grave |
| mais de 50% | gravíssima, vezes 3, com suspensão |

> Exemplo: 20 km/h a mais em uma via de 40 são **50%**: grave, no limite da gravíssima. Os mesmos 20 numa de 110 são cerca de **18%**: média.

## Como calcular de cabeça
- **10%:** corte o zero do limite. De 60, são 6.
- **20%:** dobre. São 12. Então até **72** é média.
- **50%:** a metade. São 30. Então até **90** é grave, e acima de 90 é gravíssima.

[[vel:60|Limite de 60]]
`),
        ORDEM('Do menor excesso ao maior', ['Média', 'Grave', 'Gravíssima'], 'Não existe excesso de velocidade leve.'),
        P('Limite de 60. Você passou a 80. Que infração é?', 'Grave', ['Leve', 'Média', 'Gravíssima'], 'Está entre 72 e 90.', 'vel:60'),
        P('Limite de 40. Você passou a 65. Que infração é?', 'Gravíssima', ['Leve', 'Média', 'Grave'], 'A metade de 40 é 20: acima de 60 já é gravíssima.', 'vel:40'),
        P('Limite de 80 km/h. Você passou a 90. Que infração é?', 'Média', ['Leve', 'Grave', 'Gravíssima'], '20% de 80 são 16. Até 96 é média.', 'vel:80'),
        AULA('Por que a faixa de 50% é tão dura', `
Quem passa de 50% acima do limite tem a multa **multiplicada por 3** e a CNH **suspensa na primeira vez**.

> Por quê: a energia da batida cresce com o quadrado da velocidade. A 90 numa via de 60, o carro tem mais que o **dobro** da energia. A distância para parar também mais que dobra, e quem atravessa calculou o tempo para um carro a 60.

## O radar
O excesso precisa ser medido por um **equipamento** aprovado. Uma pequena margem de erro do aparelho é descontada, e o que conta é a **velocidade considerada**, que aparece na notificação.

> Cuidado: frear em cima do radar e acelerar depois não protege ninguém e ainda causa batidas traseiras. Alguns trechos medem a velocidade **média** entre dois pontos.

E lembre: há infração mesmo **abaixo** do limite. Não reduzir perto de escolas, em chuva ou em curvas também é punido.
`),
        VF('Passar de 50% do limite suspende o direito de dirigir.', true, 'Uma vez já basta.'),
        RESUMO(['Até 20%: média. De 20% a 50%: grave. Mais de 50%: gravíssima.', '20%: corte o zero e dobre. 50%: metade.', 'Mais de 50%: multa por 3 e suspensão direta.', 'Não existe excesso de velocidade leve.']),
      ]),
    ] },
    { titulo: 'As infrações da prova', sub: 'As que aparecem sempre, agrupadas para lembrar.', licoes: [
      licao('gravissimas', 'As gravíssimas', 6, [
        AULA('Álcool, racha e ultrapassagem forçada', `
São as mais caras: multa **vezes 10** (R$ 2.934,70) e **suspensão**. Se a pessoa repetir em 12 meses, a multa **dobra**.

## Álcool e drogas
Qualquer quantidade já é infração. A suspensão é de **12 meses**, o veículo fica retido até chegar alguém habilitado e sóbrio, e a CNH é recolhida.

**Recusar** o bafômetro gera a **mesma** multa e a mesma suspensão.

> Por quê: se recusar valesse a pena, ninguém faria o teste, e a fiscalização não existiria.

## Racha e exibição
Disputar corrida na rua, fazer cavalo de pau, arrancada ou derrapagem para se exibir.

## Forçar ultrapassagem
Meter-se entre dois veículos que estão se cruzando, obrigando os outros a desviar.

> Exemplo: você ultrapassa em pista simples, vem um caminhão e ele precisa ir para o acostamento para não bater. Você forçou a passagem.
`),
        VF('Quem se recusa a fazer o teste do bafômetro escapa da multa.', false, 'A recusa tem a mesma multa e a mesma suspensão de 12 meses.'),
        P('Fazer cavalo de pau na rua dá multa multiplicada por:', '10', ['2', '3', '5'], 'E suspende o direito de dirigir.'),
        P('João bebeu uma única taça de vinho e foi parado. O que acontece?', 'Multa por 10 e 12 meses de suspensão', ['Nada, foi só uma taça', 'Advertência por escrito', 'Multa simples de 7 pontos'], 'Não existe quantidade permitida.'),
        AULA('Vezes 5, vezes 3 e vezes 2', `
| Vezes | Conduta |
|---|---|
| 5 | ultrapassar na contramão em curva, ponte ou linha contínua |
| 5 | ultrapassar pelo acostamento |
| 5 | não socorrer a vítima, estando envolvido (suspende) |
| 3 | dirigir sem CNH, ou com ela suspensa ou cassada |
| 3 | andar com o veículo sobre calçada ou ciclovia |
| 3 | passar de 50% do limite (suspende) |
| 2 | dirigir com categoria diferente |

> Cuidado: **entregar** o carro a quem não tem habilitação, tem a CNH suspensa ou categoria errada dá a **mesma** multa para você, dono do veículo.

> Exemplo: Pedro tem categoria B e pega a moto do irmão. Leva gravíssima vezes 2. O irmão, que emprestou, também leva. São duas multas na mesma noite.
`),
        LIGA('Ligue ao multiplicador', [['Álcool', 'Vezes 10'], ['Ultrapassar na contínua', 'Vezes 5'], ['Dirigir sem CNH', 'Vezes 3'], ['Categoria errada', 'Vezes 2']], 'Quanto maior o perigo, maior a conta.'),
        AULA('Gravíssimas sem multiplicador', `
Valem R$ 293,47 e 7 pontos cada:

- avançar o **sinal vermelho** ou a placa **PARE**
- **segurar ou manusear o celular**
- transportar **criança** sem o equipamento
- não dar a vez ao **pedestre na faixa**
- não dar passagem à **ambulância**
- não reduzir perto de **escola** ou ao ultrapassar ciclista
- **retorno** em local proibido
- **vaga reservada** sem credencial
- usar **faixa exclusiva de ônibus**

> Na prova: repare no que elas têm em comum. Quase todas põem em risco alguém **mais frágil**: pedestre, criança, ciclista, pessoa com deficiência, vítima esperando socorro.

## CNH vencida
Depois do vencimento, você tem **30 dias** para renovar. Passou disso, dirigir é gravíssima.
`),
        P('Você passou no sinal vermelho. Quantos pontos?', '7', ['3', '4', '5'], 'Gravíssima: 7 pontos.', 'semaforo:vermelho'),
        P('Sua CNH venceu há 45 dias. Dirigir é:', 'infração gravíssima', ['permitido', 'infração leve', 'crime'], 'A tolerância é de 30 dias.'),
        RESUMO(['Álcool, racha e forçar passagem: vezes 10 e suspensão.', 'Recusar o bafômetro dá a mesma punição.', 'Ultrapassar errado: vezes 5. Sem CNH: vezes 3. Categoria errada: vezes 2.', 'Entregar o carro a quem não pode dirigir pune você também.', 'CNH vencida: 30 dias de tolerância.']),
      ]),
      licao('graves-medias', 'Graves, médias e leves', 6, [
        AULA('As graves: 5 pontos', `
São erros que criam perigo direto ou tiram dos outros a chance de reagir:

- não usar o **cinto**, você ou um passageiro
- não dar **seta**
- não guardar **distância** do carro da frente
- estacionar em **fila dupla**, na calçada, na faixa de pedestres ou em ponte
- **desobedecer** ao agente
- não dar a **preferência** em cruzamento
- virar em local **proibido**
- andar de **ré** fora de pequenas manobras
- seguir atrás da **ambulância**
- veículo em **mau estado**, como pneu careca
- **som alto** que se ouve de fora

> Exemplo: por que a seta é grave e não leve? Porque sem ela o motociclista que vem ao lado não tem como adivinhar que você vai virar.
`),
        P('Qual destas é grave?', 'Não dar seta', ['Avançar o vermelho', 'Segurar o celular', 'Dirigir sem CNH'], 'As outras três são gravíssimas.'),
        AULA('As médias: 4 pontos', `
Atrapalham os outros ou criam um risco menor:

- ficar **sem combustível** na via. O carro é removido
- parar o carro **sobre a faixa** quando o sinal fecha
- estacionar a menos de **5 metros** da esquina ou em frente a **garagem**
- passar a menos de **1,5 metro** do ciclista
- **atirar objetos** pela janela
- jogar **água** no pedestre ao passar na poça
- rodar com a **luz apagada** quando ela é obrigatória
- usar **fone de ouvido** no trânsito
- dirigir com o **braço para fora** ou só com **uma mão** no volante
- usar calçado que **não se firma** no pé
- andar **devagar demais**, atrapalhando
- não **transferir** o veículo em 30 dias

> Por quê falta de combustível é infração: é algo que você podia evitar olhando o marcador, e um carro parado na pista causa batidas.
`),
        VF('Ficar sem combustível na rua é infração.', true, 'É média, e o carro é removido. Olhe o marcador antes de sair.'),
        AULA('As leves: 3 pontos', `
- dirigir **sem atenção** ou sem os cuidados com a segurança
- **buzinar** fora dos casos permitidos
- não portar os **documentos** obrigatórios
- usar **luz alta** em rua iluminada
- estacionar no **acostamento** sem necessidade

## Como decidir na hora da prova
Pergunte: **o que pode acontecer com os outros?**

- Pode matar: provavelmente **gravíssima**.
- Pode causar um acidente: **grave**.
- Atrapalha ou cria um risco pequeno: **média**.
- Incomoda: **leve**.

> Cuidado: há exceções que caem muito. **Celular na mão** é gravíssima, e **fone de ouvido** é média. **Avançar o PARE** é gravíssima, e **não dar a preferência** é grave.
`),
        LIGA('Qual é a gravidade?', [['Buzina à toa', 'Leve'], ['Lixo pela janela', 'Média'], ['Sem cinto', 'Grave'], ['Sinal vermelho', 'Gravíssima']], 'Pense no risco: quanto mais gente pode se ferir, mais grave.'),
        P('Você joga uma lata pela janela. Que infração é?', 'Média', ['Leve', 'Grave', 'Nenhuma'], 'Atirar objetos na via: média.'),
        P('Qual destas é infração média?', 'Fone de ouvido ao dirigir', ['Celular na mão', 'Não usar o cinto', 'Avançar o vermelho'], 'Cinto é grave. Celular na mão e sinal vermelho são gravíssimas.'),
        RESUMO(['Graves: cinto, seta, distância, fila dupla, desobedecer ao agente.', 'Médias: sem combustível, 5 m da esquina, 1,5 m do ciclista, lixo pela janela, fone.', 'Leves: falta de atenção, buzina, documentos.', 'Pense no que pode acontecer com os outros.']),
      ]),
      licao('medidas', 'Penalidade e medida', 5, [
        AULA('Castigo e providência', `
Quando o agente para um carro, podem acontecer duas coisas diferentes, e a prova adora trocar uma pela outra.

## Penalidade: o castigo
É aplicada pela **autoridade de trânsito**, depois de um processo, com direito de defesa. São seis:

- advertência por escrito
- multa
- suspensão do direito de dirigir
- cassação da CNH
- cassação da Permissão para Dirigir
- curso de reciclagem

## Medida administrativa: a providência
É tomada pelo **agente, na hora**, para acabar com o perigo ou com a irregularidade. As principais:

- **retenção** do veículo
- **remoção** do veículo
- recolhimento da CNH ou do licenciamento
- teste de alcoolemia
- transbordo do excesso de carga
- recolhimento de animais soltos na via

> Por quê existem as duas: a multa chega semanas depois. Ela não impede o motorista bêbado de seguir viagem agora. A medida impede.
`),
        VF('A multa é uma penalidade.', true, 'É um castigo pelo que foi feito.'),
        LIGA('Penalidade ou medida?', [['Multa', 'Penalidade'], ['Remoção', 'Medida administrativa'], ['Preso no pátio', 'Efeito da remoção']], 'A multa vem depois, com processo. A remoção acontece ali.'),
        P('O agente recolhe a CNH de um motorista alcoolizado na hora. Isso é:', 'medida administrativa', ['penalidade', 'cassação', 'advertência'], 'É uma providência imediata do agente. A suspensão vem depois, com processo.'),
        AULA('Reter ou remover', `
## Retenção
O veículo **fica no local** até o problema ser resolvido. Resolveu, segue viagem.

> Exemplo: um passageiro sem cinto. Ele coloca e o carro é liberado. A multa vem do mesmo jeito.

Se não dá para resolver ali, como um pneu careca, o veículo pode ser liberado para um condutor habilitado, com **prazo** para consertar, desde que tenha condições de rodar com segurança.

## Remoção
O veículo **vai para o pátio**, de guincho. Para retirar, o dono paga as multas, a remoção e as diárias, e conserta o que faltava.

> Exemplo: um carro em fila dupla, sem motorista. Não adianta esperar: ele atrapalha **ali**, então precisa sair dali.

| | Retenção | Remoção |
|---|---|---|
| Onde fica | no local | no pátio |
| Até quando | resolver o problema | pagar e regularizar |
| Exemplo | sem cinto | fila dupla |

> Cuidado: se o motorista chega antes do guincho e pode tirar o carro na hora, em geral a remoção não acontece. A **multa** continua valendo.
`),
        P('O carro está sobre a calçada, sem motorista. O que o agente faz?', 'Remove o veículo', ['Retém no local', 'Cassa a CNH', 'Nada, sem motorista'], 'Ele atrapalha ali: vai para o pátio.'),
        VF('Na retenção, o carro vai sempre para o pátio.', false, 'Na retenção ele fica no local até resolver o problema.'),
        RESUMO(['Penalidade é castigo, com processo. Medida é providência, na hora.', 'Multa, suspensão, cassação e reciclagem são penalidades.', 'Retenção: fica no local até resolver.', 'Remoção: vai para o pátio.']),
      ]),
      licao('recursos', 'Recebi uma multa. E agora?', 6, [
        AULA('A primeira carta: autuação', `
Uma multa não nasce pronta. O primeiro passo é a **autuação**: o agente ou o radar registra a infração. Depois chega a **notificação da autuação**.

Ela diz: "registramos isto. Tem algo a dizer?". **Ainda não é a multa**, e não há nada para pagar.

O órgão tem **30 dias** para expedir essa carta. Se passar do prazo, a autuação é **arquivada**.

Com ela na mão, você tem no mínimo **30 dias** para duas coisas:

- **indicar o condutor**, se não era você ao volante
- apresentar a **defesa prévia**, se há erro na autuação

> Exemplo: a carta traz a placa do seu carro, mas o modelo e a cor são de outro. É um erro no registro: motivo clássico de defesa prévia.

> Cuidado: se o dono não indica quem dirigia, os pontos ficam **com ele**. Quando o dono é uma empresa e ela não indica, recebe mais uma multa.
`),
        P('A primeira carta que chega é:', 'a notificação da autuação', ['a multa para pagar', 'a suspensão', 'a decisão do recurso'], 'Ela avisa que houve um registro contra você.'),
        P('Você emprestou o carro e chegou a notificação da autuação. O que faz primeiro?', 'Indico quem dirigia, no prazo', ['Pago logo a multa', 'Espero a cobrança chegar', 'Recorro à Jari'], 'A indicação tem prazo de 30 dias. Depois disso, os pontos ficam com o dono.'),
        AULA('A segunda carta: penalidade', `
Se você não se defendeu, ou se a defesa foi negada, chega a **notificação da penalidade**. **Essa é a multa**, com valor e vencimento.

Você pode pagar ou recorrer:

| Etapa | Quem decide |
|---|---|
| Defesa prévia | o órgão que autuou |
| 1º recurso | a **Jari** |
| 2º recurso | a segunda instância, como o **Cetran** |

**Jari** é a Junta Administrativa de Recursos de Infrações. Cada recurso tem prazo de no mínimo **30 dias**.

Enquanto o recurso é analisado, a penalidade fica **suspensa**, inclusive os pontos.

> Por quê: ninguém pode ser punido sem a chance de se defender. O processo existe para corrigir erros do órgão também.
`),
        VF('A defesa prévia vem antes da multa.', true, 'Se ela for aceita, a multa nem é aplicada.'),
        ORDEM('O caminho da multa', ['Autuação', 'Defesa prévia', 'Multa', 'Recurso à Jari', 'Segunda instância'], 'Em cada etapa há um prazo escrito na notificação.'),
        P('Quem julga o recurso contra a multa?', 'A Jari', ['O agente que multou', 'A Polícia Civil', 'A autoescola'], 'É a Junta Administrativa de Recursos de Infrações.'),
        AULA('Pagar e responder', `
## Desconto
- **20%:** pagando até o vencimento.
- **40%:** pelo sistema de notificação eletrônica, **reconhecendo** a infração e **abrindo mão** de defesa e recurso.

> Cuidado: pagar com 20% não impede você de recorrer. Se ganhar, o dinheiro volta. Com 40%, você desiste de recorrer.

## Quem responde pelo quê
- **Condutor:** pelos atos na direção, como velocidade, sinal vermelho e celular.
- **Proprietário:** pela regularização, conservação e documentos do veículo.

> Exemplo: seu amigo dirige o seu carro com o licenciamento vencido e fura o vermelho. O sinal é dele, se você o indicar. O licenciamento é seu.
`),
        P('Seu amigo dirigia o seu carro e furou o sinal. De quem são os pontos?', 'Dele, se eu o indicar no prazo', ['Sempre do dono', 'Dos dois', 'De ninguém'], 'Se você não indicar, os pontos ficam com você.'),
        RESUMO(['Primeira carta: autuação. Segunda carta: multa.', '30 dias para o órgão notificar, ou arquiva.', 'Indicação do condutor e defesa prévia: antes da multa.', 'Depois: Jari e segunda instância.', 'Condutor responde pela direção. Dono, pelo veículo.']),
      ]),
      licao('crimes', 'Crimes de trânsito', 6, [
        AULA('Infração ou crime?', `
As duas podem nascer do mesmo ato, mas seguem caminhos separados.

| | Infração | Crime |
|---|---|---|
| Quem julga | órgão de trânsito | a Justiça |
| Resultado | multa, pontos, suspensão | prisão, multa penal, proibição de dirigir |
| Ficha | prontuário da CNH | antecedentes criminais |

## Álcool: onde está a linha
- **Infração:** qualquer quantidade.
- **Crime:** a partir de **0,3 mg por litro de ar** (bafômetro) ou **6 decigramas por litro de sangue**, ou quando há **sinais** de que a pessoa perdeu a capacidade de dirigir.

A pena do crime vai de **6 meses a 3 anos** de detenção, multa e suspensão ou proibição de dirigir.

> Exemplo: Marcos recusou o bafômetro, mas não conseguia ficar em pé. Além da infração pela recusa, pode responder pelo crime: vídeo, testemunhas e exame médico servem de prova.
`),
        P('O bafômetro marcou 0,35 mg/L. Isso é:', 'infração e crime', ['só infração', 'só crime', 'permitido'], 'A partir de 0,3 mg/L, você responde pelos dois.'),
        VF('Quem recusa o bafômetro não pode responder por crime.', false, 'Sinais de embriaguez, vídeos e testemunhas também servem de prova.'),
        AULA('Matar ou ferir sem querer', `
**Culposo** é o crime **sem intenção**. A pessoa não quis o resultado, mas o causou por imprudência, negligência ou imperícia.

- **Homicídio culposo:** detenção de **2 a 4 anos** e suspensão ou proibição de dirigir.
- **Lesão corporal culposa:** detenção de **6 meses a 2 anos** e suspensão ou proibição de dirigir.

## O que aumenta a pena
A pena cresce de um terço à metade se o motorista:

- não tinha habilitação
- atingiu a vítima na **faixa de pedestres ou na calçada**
- **não prestou socorro**, podendo prestar
- dirigia transporte de passageiros, a trabalho

Se estava sob efeito de **álcool ou drogas**, o homicídio culposo passa a ter pena de **reclusão de 5 a 8 anos**.

> Por quê: na faixa e na calçada, a pessoa estava onde devia estar. Quem bebeu e dirigiu escolheu correr um risco que conhecia.
`),
        VF('Quem atropela sem querer não comete crime.', false, 'Sem intenção é crime culposo. Continua sendo crime.'),
        AULA('Crimes mesmo sem ninguém ferido', `
- participar de **racha**, pondo os outros em risco
- dirigir **sem habilitação**, gerando perigo
- **entregar** o carro a quem não é habilitado, está bêbado ou sem condições. Vale mesmo que nada aconteça
- **violar a suspensão** ou a proibição de dirigir
- andar em velocidade incompatível perto de **escolas, hospitais e aglomerações**, gerando perigo

## Depois do acidente
- **não socorrer** a vítima, ou não pedir ajuda, é crime
- **fugir** do local para escapar da responsabilidade é crime
- **mudar a cena**, movendo o carro para enganar a perícia, também é

> Cuidado: quem presta **socorro imediato e completo** à vítima não é preso em flagrante nem precisa pagar fiança. A lei incentiva quem fica.

> Exemplo: você se envolveu num acidente e está com medo. Ficar, sinalizar e chamar o 192 protege a vítima e também você. Fugir transforma um problema em dois crimes.
`),
        P('Você empresta o carro a um amigo bêbado. Isso é:', 'crime, mesmo que nada aconteça', ['problema só dele', 'infração leve', 'permitido, se for perto'], 'Entregar a direção a quem não está em condições é crime.'),
        P('Você se envolveu em um acidente com vítima. O que faz?', 'Fico, sinalizo e chamo socorro', ['Vou embora e ligo depois', 'Levo o carro para casa', 'Combino com a família'], 'Fugir e omitir socorro são crimes.'),
        RESUMO(['Infração vai para o órgão de trânsito. Crime vai para a Justiça.', 'Crime por álcool: 0,3 mg/L de ar, 6 dg/L de sangue ou sinais claros.', 'Culposo é sem intenção, e continua sendo crime.', 'Emprestar o carro a quem bebeu é crime.', 'Ficar e socorrer evita a prisão em flagrante.']),
      ]),
    ] },
    { titulo: 'Habilitação e documentos', sub: 'Do primeiro exame à CNH definitiva.', licoes: [
      licao('categorias', 'As categorias', 7, [
        AULA('Motos e carros: ACC, A e B', `
A categoria diz **quais veículos** você pode dirigir. A lógica é o risco: quanto maior, mais pesado ou com mais gente, mais experiência se exige.

- **ACC:** só ciclomotores, de até 50 cilindradas.
- **A:** veículos de duas ou três rodas, com ou sem carro lateral. Quem tem A também pode pilotar ciclomotor.
- **B:** carros, caminhonetes e vans, com dois limites ao mesmo tempo: até **3.500 kg** de peso bruto total e até **8 lugares**, sem contar o do motorista.

> Por quê "sem contar o motorista": um carro de 9 lugares no total ainda é categoria B. Oito passageiros mais você.

A lei recente abriu uma folga na B para veículos **elétricos e híbridos** com tração principalmente elétrica: até **4.250 kg**, porque a bateria pesa. E **motor-casa** de até 6.000 kg também entra na B.

> Cuidado: A e B não se misturam. Quem tem só B não pilota moto nenhuma, nem de baixa cilindrada. Quem quer as duas tira **AB**.
`),
        ESCREVE('Quantos passageiros, no máximo, na categoria B?', ['8', 'oito'], 'Oito, sem contar o motorista.'),
        AULA('Caminhão, ônibus e carreta: C, D e E', `
- **C:** veículos de **carga** acima de 3.500 kg. Inclui o que a B permite.
- **D:** veículos de **passageiros** com mais de **8 lugares**, além do motorista. Inclui a B e a C.
- **E:** combinação em que a parte puxada, como reboque ou semirreboque, tem **6.000 kg ou mais**, ou mais de 8 lugares.

> Na prova: associe a letra. **C** de carga, **D** de dezenas de pessoas, **E** de engate.

> Exemplo: um micro-ônibus de 20 lugares pesa menos que muito caminhão, mas pede **D**. O que decide é o número de pessoas, e não o peso.

> Exemplo: um carro com uma carretinha leve, de 500 kg, continua sendo B. O engate só pede E quando o reboque chega a 6.000 kg.
`),
        P('Um caminhão de 8 toneladas pede qual categoria?', 'C', ['A', 'B', 'ACC'], 'Carga acima de 3.500 kg.'),
        LIGA('Ligue o veículo', [['Moto', 'A'], ['Carro', 'B'], ['Caminhão', 'C'], ['Ônibus', 'D'], ['Carreta', 'E']], 'De A a E, do menor ao maior.'),
        P('Quem tem só a categoria B pode pilotar moto?', 'Não', ['Sim, até 125 cc', 'Sim, na cidade', 'Sim, com capacete'], 'Moto pede A. Muita gente tira as duas: AB.'),
        P('Um micro-ônibus leva 16 passageiros. Que categoria ele pede?', 'D', ['B', 'C', 'A'], 'São mais de 8 passageiros. O peso não importa aqui.'),
        AULA('Como subir de categoria', `
| Para | Idade | Experiência |
|---|---|---|
| C | sem idade extra | 1 ano na B |
| D | mais de 21 | 2 anos na B ou 1 na C |
| E | mais de 21 | 1 ano na C |

Também conta o seu comportamento: a lei exige, por exemplo, **não ter mais de uma gravíssima** nos últimos 12 meses para passar à C.

Quem quer transportar **escolares, passageiros, emergência ou produtos perigosos** precisa ainda de um **curso especializado**.

As categorias C, D e E exigem **exame toxicológico**, repetido a cada **2 anos e 6 meses** até os 70 anos.

> Por quê: um ônibus leva dezenas de vidas, e uma carreta carregada faz muito estrago. A lei quer gente experiente e sem histórico de risco nesses volantes.
`),
        VF('Dirigir com categoria diferente da exigida é infração gravíssima.', true, 'Multa multiplicada por 2.'),
        RESUMO(['A: motos. B: até 3.500 kg e 8 passageiros.', 'C de carga, D de dezenas de pessoas, E de engate pesado.', 'C pede 1 ano de B. D e E pedem mais de 21 anos.', 'C, D e E: exame toxicológico.', 'Categoria errada: gravíssima, vezes 2.']),
      ]),
      licao('ppd', 'Permissão e CNH', 6, [
        AULA('Do cadastro à Permissão', `
Para começar, você precisa ser **penalmente imputável** (na prática, ter 18 anos), **saber ler e escrever** e ter documento de identidade e CPF.

## Os exames
- **aptidão física e mental** e **avaliação psicológica**
- **teórico:** 30 questões, com no mínimo **20 acertos**
- **prático:** direção, na categoria que você escolheu

A prova teórica dura no mínimo **1 hora**. Quem tem dislexia, TDAH ou autismo pode pedir o **dobro** do tempo. Não passou? Pode tentar de novo.

## A Permissão para Dirigir
Aprovado em tudo, você recebe a **PPD**, que vale **1 ano**. Ela permite dirigir normalmente em todo o país.

> Por quê um ano de teste: o começo é a fase de maior risco. A lei quer ver como você se comporta antes de dar a CNH definitiva.

A lei também passou a exigir o **exame toxicológico** na primeira habilitação A e B. Confirme no Detran do seu estado como está sendo aplicado.
`),
        ESCREVE('Quantas questões você precisa acertar na prova teórica?', ['20', 'vinte'], 'Vinte de trinta.'),
        AULA('O ano de teste', `
No fim da PPD, você recebe a CNH definitiva se, durante o ano, **não**:

- cometeu infração **grave**
- cometeu infração **gravíssima**
- foi **reincidente em média**, ou seja, cometeu duas

| Você cometeu | Recebe a CNH? |
|---|---|
| uma leve | sim |
| uma média | sim |
| duas médias | não |
| uma grave ou gravíssima | não |

Se não receber, precisa **recomeçar todo o processo**, do zero.

> Exemplo: Lia passou o ano sem multas. No último mês, foi flagrada sem cinto. É grave: ela perde a CNH definitiva e volta ao começo.

> Cuidado: na PPD, não funciona a conta de 20, 30 ou 40 pontos. Uma única infração grave já basta.
`),
        P('Durante a Permissão, você cometeu uma infração grave. O que acontece?', 'Não recebo a CNH e recomeço', ['Pago a multa e pronto', 'Perco 5 pontos apenas', 'A Permissão ganha mais 1 ano'], 'Uma grave já impede a CNH definitiva.'),
        VF('Uma única infração média faz perder a CNH definitiva.', false, 'O problema é repetir. Duas médias, sim.'),
        P('Na Permissão, você recebeu uma multa leve por buzinar. E a CNH definitiva?', 'Recebo normalmente', ['Perco e recomeço', 'Espero mais um ano', 'Faço reciclagem'], 'Impedem a CNH: uma grave, uma gravíssima ou duas médias.'),
        AULA('De quanto em quanto tempo renovar', `
A validade segue o **exame médico**, e depende da idade:

| Idade | Validade |
|---|---|
| até 49 anos | 10 anos |
| de 50 a 69 anos | 5 anos |
| 70 anos ou mais | 3 anos |

O médico pode dar um prazo **menor** se houver uma condição que precise de acompanhamento.

Vencida a CNH, você ainda tem **30 dias** para dirigir com ela. Depois disso, é infração gravíssima.

Se a CNH traz a observação de **lentes corretivas**, dirigir sem óculos ou lentes também é gravíssima.

> Por quê: visão e reflexos mudam com o tempo. A renovação é a chance de descobrir um problema antes que ele cause um acidente.
`),
        LIGA('De quanto em quanto tempo?', [['30 anos de idade', '10 anos'], ['55 anos de idade', '5 anos'], ['72 anos de idade', '3 anos']], 'O exame médico define a validade.'),
        RESUMO(['Prova: 30 questões, 20 acertos.', 'PPD vale 1 ano.', 'Uma grave, uma gravíssima ou duas médias: sem CNH, recomeça.', 'Validade: 10 anos até 49, 5 de 50 a 69, 3 a partir de 70.']),
      ]),
      licao('documentos', 'Documentos e órgãos', 6, [
        AULA('O que levar e o que transferir', `
## Ao dirigir
- **CNH ou PPD**
- **CRLV**, o licenciamento do ano

Os dois valem em papel ou **digitais**, no aplicativo oficial. Se o agente consegue consultar o sistema na hora, a falta do documento em si pode ser dispensada.

> Cuidado: foto, print ou cópia **não** valem. O aplicativo oficial tem um código que o agente confere.

## CRV e CRLV
- **CRV:** prova que o carro foi **registrado** e de quem ele é.
- **CRLV:** prova que o carro está **licenciado** neste ano, com impostos e multas em dia.

## Compra e venda
- **quem compra** tem **30 dias** para transferir. Depois, é infração média
- **quem vende** deve **comunicar a venda** ao Detran. Se o comprador não transferir, há um prazo de **60 dias** para isso

> Exemplo: você vendeu o carro, não comunicou e o novo dono fura radares por três meses. As multas chegam na sua casa, e você pode responder junto com ele.
`),
        P('Uma foto da CNH na galeria vale como documento?', 'Não', ['Sim, se for nítida', 'Sim, com RG', 'Sim, na cidade'], 'Vale o original ou a versão do aplicativo oficial.'),
        ESCREVE('Em quantos dias o comprador deve transferir o veículo?', ['30', '30 dias', 'trinta'], 'Trinta dias. Depois, é infração média.'),
        P('Você vendeu o carro. O que protege você das multas do novo dono?', 'Comunicar a venda ao Detran', ['Guardar a chave reserva', 'Tirar foto do comprador', 'Esperar ele transferir'], 'Sem a comunicação, você pode responder junto com ele pelas penalidades.'),
        AULA('Quem é quem no trânsito', `
O trânsito é cuidado por vários órgãos, que formam o **Sistema Nacional de Trânsito**. Separe por função.

| Órgão | O que faz |
|---|---|
| **Contran** | cria as normas para o país |
| **Cetran** | conselho estadual, julga recursos em segunda instância |
| **Senatran** | órgão máximo executivo da União, coordena o sistema |
| **Detran** | CNH, registro e licenciamento, no estado |
| **Órgão municipal** | ruas da cidade: placas, semáforos, vagas |
| **PRF** | patrulha as rodovias federais |
| **Dnit e DER** | cuidam das rodovias federais e estaduais |
| **Jari** | julga recursos contra multas |

> Na prova: quem termina em "**tran**" e começa com "Con" ou "Ce" é **conselho**: discute e normatiza. O Detran **executa**: atende você.

> Exemplo: um semáforo do centro está com defeito. Você liga para a **prefeitura**, e não para o Detran. A sua CNH vai vencer: aí é o **Detran**.
`),
        P('Quem escreve as normas de trânsito do país?', 'O Contran', ['O Detran', 'A prefeitura', 'A autoescola'], 'O Conselho Nacional de Trânsito.'),
        LIGA('Quem faz o quê?', [['Contran', 'Cria as normas'], ['Detran', 'CNH e veículos'], ['PRF', 'Rodovias federais'], ['Jari', 'Julga recursos']], 'O município cuida das ruas da cidade.'),
        P('Quem cuida da sinalização das ruas da cidade?', 'O município', ['A PRF', 'O Contran', 'O Detran'], 'Placas, semáforos e estacionamento são do órgão municipal.'),
        RESUMO(['CNH e CRLV, em papel ou no aplicativo oficial. Foto não vale.', 'Comprou: transfira em 30 dias. Vendeu: comunique.', 'Contran cria as normas. Senatran coordena. Detran atende.', 'Ruas da cidade são do município.']),
      ]),
    ] },
  ],
}
