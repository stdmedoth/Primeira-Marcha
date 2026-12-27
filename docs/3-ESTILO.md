# Aparência, textos e lições que já custaram caro

Tudo aqui veio do uso de verdade de um app feito com esta base. Cada item da segunda parte foi uma reclamação.

## Aparência

- Cor cheia nos módulos, na ação principal da tela Hoje e nos jogos. O resto fica em cartões neutros (`.block`, `.paper`), para a cor continuar chamando atenção.
- Movimento em toda tela, mas curto e sem esconder nada. Depois da resposta, os botões não mudam de lugar. Tudo para com Animações desligadas ou com "reduzir movimento" no celular.
- A cor cheia fica para as telas em que a pessoa está respondendo ou para a capa de um curso.
- Uma ação principal por tela (`.cta`). As outras são `.soft`, `.ghost` ou `.mini`.
- Ícone à esquerda, texto à direita. Ícones de traço, de `icones.js`. Sem emoji.
- Títulos em Bricolage, o resto em Figtree. As cores vêm das variáveis do alto de `style.css`.
- Tudo precisa funcionar no claro e no escuro, em 360 x 640 e em 412 x 915.
- Botão com pelo menos 44 px de altura. Texto de leitura com 16 px ou mais.

## O que irrita quem usa

1. **Coisa mudando de lugar depois da resposta.** Os botões ficam onde estavam; o motivo aparece embaixo.
2. **Janela ou comemoração no meio de uma atividade.** Nada aparece por cima de quem está respondendo.
3. **O importante fora da tela.** Pergunta, figura e respostas precisam caber juntas. Se não couber, encolha a figura.
4. **Rolagem que pula.** Depois de responder, a tela não volta ao topo.
5. **Pergunta fora do assunto.** O desafio de uma lição só pergunta sobre ela.
6. **Janela sem saída.** Toda folha tem um botão de fechar ou um X.
7. **Função escondida.** Se é boa, aparece na tela Hoje ou em uma aba.
8. **Lista enorme** onde cabia uma busca ou um grupo.
9. **Perder o que estava fazendo** ao fechar o app.
10. **Aviso que não dá para dispensar.**
11. **"Errou" sem o motivo.** Toda resposta explica por quê.
12. **Voz robótica.** A leitura em voz alta do sistema soa mal: não acrescente sem pedido.

## Textos

- Frase curta, voz ativa, palavra comum. Fale com "você".
- Diga o que acontece, sem propaganda: "Você errou 3. Elas voltam amanhã", e não "Continue arrasando!".
- Botão diz a ação: "Começar o simulado", e não "OK".
- Erro diz o que houve e o que fazer: "Sem conexão. Tente de novo."
- Sem travessão, sem ponto de exclamação em série, sem culpa por faltar um dia.
- Singular e plural certos: use `pl(n, 'dia', 'dias')`.

## Personagens

`boneco(id, { h, n, cab })` desenha um personagem. Humores: `ok`, `feliz`, `triste`, `pensa`, `dorme`. Os nomes e as falas curtas ficam em `QUEM`, em `elenco.js`; os desenhos, em `elenco.json`. Use para ensinar e receber, com pouca fala. Não copie personagem de outra marca.

## Dinheiro

- O gratuito precisa servir de verdade. Quem não paga também recomenda.
- Preço e "renova sozinho" ficam à vista, antes do botão.
- Nunca feche algo que a pessoa já tinha aberto sem avisar.
- Só ofereça o Premium quando a pessoa toca em algo fechado ou termina algo.
