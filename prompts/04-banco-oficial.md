Anexei um PDF com perguntas de prova: NOME DO DOCUMENTO, de QUEM PUBLICOU.

1. Veja a estrutura do PDF: quantas páginas, como cada pergunta começa, como a certa é marcada, onde está o comentário, quais têm figura. Me diga se há alguma condição de uso escrita nele.
2. Escreva um script em `web/importa/` que leia o PDF e crie os arquivos em `src/conteudo/banco/`. Nada de digitar pergunta à mão. Mantenha enunciado, alternativas e comentário como estão; corrija só quebras de linha.
3. Dê ids fixos, na ordem do documento. Guarde a página de origem em `fonte`.
4. Ligue cada pergunta a um tema e, quando a lição existir, a uma lição.
5. Confira e me mostre os números:
   - total no PDF e total importado, por tema e por nível;
   - perguntas sem uma certa ou sem três erradas;
   - repetidas;
   - perguntas com figura e se a figura já existe no app;
   - 30 sorteadas, comparadas uma a uma com a página do PDF.
6. Se achar uma resposta que parece contrariar a norma, não mude. Ponha em `docs/DUVIDAS.md`, com a página e o motivo.

Só diga que terminou se os totais baterem. Depois, o ciclo do `CLAUDE.md` e o zip.
