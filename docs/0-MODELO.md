# Modelo de app de cursos

Este pacote é um app Android pronto, com um curso de trânsito de exemplo dentro. Você troca o conteúdo e o nome, e ele vira outro app.

## Como começar um app novo

1. Guarde este zip. Ele é o seu original: para cada app novo, comece dele.
2. Abra um chat novo com o Claude e **anexe o zip**.
3. Cole o texto de `prompts/00-comecar.md`. Para o app da CNH, use `prompts/cnh/1-comecar.md`.
4. Siga os outros prompts na ordem. Cada um termina com o chat entregando um zip novo.
5. Quando o chat ficar muito longo, abra outro, anexe **o zip mais recente** e cole `prompts/09-continuar.md`.

## O que vem pronto

- Lições curtas com sete tipos de passo, personagens e som.
- Desafio com medalha, revisão espaçada, treino por tema e treino dos erros.
- Simulado igual à prova: relógio, marcar para rever, pular, continuar depois de fechar o app.
- Chance estimada de passar, sequência de dias, meta e lembretes.
- Catálogo com busca (no exemplo, placas) e uma lista de etapas para marcar.
- Tema claro e escuro, cópia de segurança e funcionamento sem internet.
- Opcional: conta, sincronização entre celulares e assinatura pela Play Store.
- Geração do app pelo GitHub e o site com a política de privacidade, que a Play Store exige.

## O que não vem

Ranking, amigos, duelos e painel de administração, que existem na Capivarada, ficaram de fora para o modelo ser menor e mais seguro de mexer. Os comandos de administração estão no fim de `nuvem/banco.sql`.

## Onde está cada coisa

| Arquivo | Para que serve |
|---|---|
| `CLAUDE.md` | Regras que o chat precisa seguir. É o mais importante |
| `docs/1-ARQUITETURA.md` | Como o código funciona |
| `docs/2-CONTEUDO.md` | Como escrever lições, perguntas e figuras |
| `docs/3-ESTILO.md` | Aparência, textos e o que já deu errado antes |
| `docs/4-PUBLICAR.md` | GitHub, Supabase e Play Store, passo a passo |
| `docs/CNH.md` | Pesquisa e plano do app da CNH |
| `prompts/` | Os textos para colar |

## Antes de publicar qualquer app

- Troque o nome e o identificador **antes** da primeira publicação. Depois, o identificador não muda mais.
- Cada app precisa de um projeto próprio no Supabase e de um repositório próprio no GitHub. A chave de assinatura pode ser a mesma, mas guarde uma cópia fora do GitHub.
- As chaves secretas nunca vão para o chat nem para o código.
