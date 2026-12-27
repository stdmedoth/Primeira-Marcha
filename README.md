<div align="center">

[![Primeira Marcha: a teoria da prova da CNH, um passo de cada vez](docs/img/capa.png)][site]

**Estude para a prova teórica da CNH em lições de poucos minutos.**<br>
Sem cadastro, sem anúncios e sem internet.

### [Abrir o app no navegador][app] · [Baixar para Android](../../releases/latest) · [Conhecer o site][site]

</div>

<br>

<img align="right" width="270" src="docs/img/demo.gif" alt="Uma lição do app: o instrutor Caio explica quem passa primeiro no cruzamento, os carros andam na ordem certa e vem uma pergunta">

## Ensina antes de perguntar

A maioria dos apps para a prova da CNH é um simulado atrás do outro. Você decora respostas, mas não entende a regra.

Aqui é o contrário: **uma ideia por tela**, explicada em poucas linhas, com um exercício logo depois. Se a dúvida é quem passa no cruzamento, os carros andam na sua frente, na ordem certa.

- **53 lições**, de 4 a 7 minutos
- **542 perguntas** próprias, cada uma com o porquê da resposta e a fonte
- **135 placas** em um catálogo com busca
- **Simulado** com 30 questões, relógio e resultado por tema

<br clear="right">

## Seis módulos, cada um com quem entende

| | Módulo | O que você aprende |
|---|---|---|
| **Nina**, agente de trânsito | Placas e sinais | Placas, faixas no chão, semáforo e gestos |
| **Caio**, instrutor | Circulação | Quem passa, velocidade, ultrapassagem, estacionamento |
| **Gil**, motociclista | Direção defensiva | Ver o perigo antes, chuva, freios, sono e celular |
| **Vera**, advogada | Infrações e habilitação | Pontos, multas, recursos, crimes e o caminho até a CNH |
| **Dora**, socorrista | Socorro e cidadania | O que fazer, e o que nunca fazer, em um acidente |
| **Seu Raul**, mecânico | O carro | Luzes do painel, peças e manutenção |

![Tela inicial com as missões do dia, lista de módulos e a trilha de lições em forma de rua](docs/img/telas-1.png)

## O que você erra volta, no dia certo

Errou em qualquer lugar do app, a pergunta vai para o **Caderno de erros** e volta no dia seguinte. A cada acerto no dia marcado, ela demora mais a voltar. Com três acertos em dias diferentes, está dominada e sai da fila.

Se você marcar a data da prova, as revisões se ajustam a ela. O cálculo dos intervalos usa o [FSRS](https://github.com/open-spaced-repetition/ts-fsrs), algoritmo que o Anki também oferece.

![Uma lição sobre preferência no cruzamento, a resposta comentada pelo instrutor e o caderno de erros](docs/img/telas-2.png)

**E para dar vontade de voltar:** missões do dia, níveis de Pedestre a Mestre do volante, 12 conquistas e o **Placa relâmpago**, um jogo de reconhecer placas em 60 segundos.

## Como usar

| Onde | Como |
|---|---|
| **Navegador** | [Abra o app][app]. No iPhone, use Compartilhar > Adicionar à Tela de Início. Depois da primeira vez, funciona sem internet |
| **Android** | Baixe o `app.apk` em [Releases](../../releases/latest) e abra no celular |

Começou no navegador e quer continuar no Android? Em **Ajustes**, salve uma cópia do progresso e restaure no outro.

## Para quem programa

Uma tela em JavaScript puro, sem framework, empacotada em um único HTML. No Android, uma casca fina em Kotlin a mostra em uma WebView e guarda tudo em SQLite.

```bash
cd web && npm install
node confere.mjs                       # confere o conteúdo: ids, fontes, figuras, alternativas
node build.mjs --navegador             # gera o app, o site e web/navegador.html
node testes/revisao.mjs                # a repetição espaçada, com os dias passando
python3 testes/tudo.py light 390 800   # percorre o app inteiro no Chrome (pede playwright)
```

| Pasta | O que tem |
|---|---|
| `web/src/conteudo/` | Cursos, perguntas, placas e símbolos. É só aqui que o app fala de trânsito |
| `web/src/nucleo/` | Revisão, progresso, personagens, sons |
| `web/src/telas/` | Uma tela por arquivo |
| `app/` | A casca Android |
| `site/` | A página e o app para o navegador, gerados pelo build |
| `docs/` | [Arquitetura](docs/1-ARQUITETURA.md), [conteúdo](docs/2-CONTEUDO.md), [estilo](docs/3-ESTILO.md) e [publicação](docs/4-PUBLICAR.md) |

## Achou um erro?

Regra de trânsito muda, e a gente também erra. [Abra um relato](../../issues/new) com a pergunta e a fonte certa. Os pontos que ainda estamos conferindo ficam em [docs/DUVIDAS.md](docs/DUVIDAS.md).

## Aviso

App independente. Não tem ligação com o governo, com a Senatran nem com os Detrans, não substitui o curso teórico oficial e não emite certificado. As perguntas são próprias, e não as do Banco Nacional de Questões. Em caso de dúvida, vale o [Código de Trânsito Brasileiro](https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm).

O que vem de terceiros está em [LICENCAS.md](LICENCAS.md).

<!-- Troque SEU-USUARIO e, se for outro, o nome do repositório. É só aqui. -->
[site]: https://SEU-USUARIO.github.io/primeira-marcha/
[app]: https://SEU-USUARIO.github.io/primeira-marcha/app/
