# Publicar

O dono do app faz estes passos. O chat orienta, um de cada vez, e nunca pede chave nem senha.

## 1. GitHub: gerar o app

1. Crie um repositório e envie **todo** o conteúdo da pasta, inclusive `.github`. Pelo site do GitHub, pastas que começam com ponto podem ficar escondidas no computador: ative "mostrar itens ocultos".
2. A chave que assina o app. Crie uma vez e guarde fora do GitHub, junto da senha. Quem a perde não consegue mais atualizar o app instalado pelo APK.

   ```
   keytool -genkeypair -storetype PKCS12 -keystore chave.p12 -alias app -keyalg RSA -keysize 4096 -validity 10000
   base64 -w0 chave.p12
   ```
3. Em **Settings > Secrets and variables > Actions > Secrets**, crie `CHAVE_P12` (o texto em base64) e `CHAVE_SENHA`.
4. Na aba **Variables**, crie `CONTATO`, com um e-mail só do app. Ele aparece na política de privacidade.
5. Em **Settings > Pages > Source**, escolha **GitHub Actions**.
6. Em **Actions**, rode "Publicar o site do app" e depois "Gerar APK". O `app.apk` aparece em **Releases**; o `app.aab`, para a Play Store, no fim da página da execução.

**A página e o README.** O site publicado tem a apresentação, o app para o navegador em `/app/` e a política de privacidade. Os endereços do repositório são preenchidos sozinhos. Se o repositório mudar de nome ou de dono, troque o endereço nas duas últimas linhas do `README.md`. No alto da página do repositório, em **About**, cole o endereço do site, e em **Settings > General > Social preview**, envie `docs/img/capa.png`: é a imagem que aparece quando alguém compartilha o link.

A apresentação é escrita em `web/site/inicio.js`. A pasta `site/` é gerada: rode `node build.mjs` antes de enviar. O site abre partes do app por endereço: `/app/#modulo/sinais`, `#placas`, `#simulado`, `#raio`, `#caderno`.

Cada envio gera uma versão nova, que instala por cima da anterior sem perder o progresso.

| Erro na execução | O que fazer |
|---|---|
| Faltam os segredos CHAVE_P12 e CHAVE_SENHA | passo 3 |
| keystore password was incorrect | a senha não é a da chave, ou o base64 foi copiado pela metade |
| Get Pages site failed | passo 5 |
| Não aparece nenhuma execução | a pasta `.github` não foi enviada |
| Unresolved reference, em um arquivo .kt | erro de código: mande o texto ao chat |

## 2. Testar no celular

Instale o `app.apk` e confira: abrir pela primeira vez, fazer uma lição, fechar e abrir de novo, modo avião, botão Voltar em cada tela, lembrete, tema escuro e girar o aparelho. O navegador não mostra problemas de WebView.

## 3. Conta e sincronização (Supabase)

Opcional. Sem isto, o app funciona inteiro no aparelho, sem conta e sem limites.

1. **Projeto.** Em supabase.com, crie um projeto gratuito. Escolha a região São Paulo.
2. **Banco.** Abra **SQL Editor**, cole o conteúdo de `nuvem/banco.sql` e clique em **Run**. A cada versão nova do app, rode o arquivo de novo: ele não apaga nada.
3. **Volta para o app.** Em **Authentication > URL Configuration**, adicione em **Redirect URLs** os dois endereços: `app.primeiramarcha://login` e `app.primeiramarcha://login/senha`
4. **E-mails.** O serviço de e-mail que vem no Supabase só entrega para a equipe do projeto e manda 2 por hora.
   - **Para testar:** em **Authentication > Sign In / Providers > Email**, desligue **Confirm email**. A pessoa cria a conta e já entra.
   - **Para publicar:** ligue de novo e configure um SMTP próprio em **Authentication > Emails**. **Isto é obrigatório para lançar:** o e-mail que vem com o Supabase só entrega para quem é do seu projeto, e só 2 por hora. Sem um SMTP próprio, ninguém de fora consegue confirmar a conta nem trocar a senha. O Resend e o Brevo têm plano grátis. Depois de ligar, aumente o limite em **Authentication > Rate Limits** (começa em 30 por hora). Quem entra com o Google não depende disso.
5. **App.** Em **Project Settings > API Keys**, copie a chave pública, que começa com `sb_publishable_`, e edite `app/src/main/assets/nuvem.json` (ou use as variáveis `NUVEM_URL` e `NUVEM_CHAVE` do GitHub, do passo 1):

   ```json
   {
     "url": "https://SEU-PROJETO.supabase.co",
     "chave": "sb_publishable_...",
     "google": false
   }
   ```

   A chave pública pode ir no app: quem protege os dados são as regras do `banco.sql`. **Nunca** coloque a chave secreta (`sb_secret_...`).
6. Envie a mudança para o GitHub e instale o APK novo.

## 4. Entrar com Google (opcional)

1. No Supabase, em **Authentication > Providers > Google**, copie o endereço de callback.
2. Em console.cloud.google.com, abra **Google Auth Platform**, preencha o nome do app e seu e-mail, e em **Clients** crie um cliente do tipo **Web application**. Em **Authorized redirect URIs**, cole o callback.
3. Copie o **Client ID** e o **Client Secret** para o Supabase e ative o provedor. O segredo fica só no Supabase.
4. Pronto: o app pergunta ao Supabase se o Google está ligado e mostra o botão sozinho. A variável `NUVEM_GOOGLE` não é mais necessária.
5. Em **Audience**, toque em **Publish app** para tirar o app do modo de teste.

A tela do Google mostra o endereço do projeto no Supabase, e não o nome do app, até você verificar a marca no Google.

## 5. Assinatura (opcional)

Faça quando for vender. A cobrança começa **desligada**, e todo mundo usa tudo.

**No Play Console**

1. Diga que a conta vai ganhar dinheiro e crie o **perfil de pagamentos**. A partir daí seu endereço aparece na loja.
2. Envie o `Primeira Marcha.aab` para o **teste interno**. O Google só deixa criar a assinatura depois de receber uma versão com cobrança.
3. Em **Monetizar com o Google Play > Produtos > Assinaturas**, crie a assinatura com o código **`premium`**, exatamente assim.
4. Dentro dela, crie dois planos básicos de renovação automática e **ative** cada um:
   - `mensal`, 1 mês
   - `anual`, 1 ano

   O preço é seu. Em app de prova, muita gente usa por 1 a 3 meses: vale pensar em um plano de 3 meses.

   Não crie oferta de teste grátis no Play Console: o app já dá os dias de teste definidos em `plataforma.dias_teste`, sem cartão.

**No Google Cloud** (console.cloud.google.com)

5. Procure **Google Play Android Developer API** e clique em **Ativar**.
6. Em **IAM e administrador > Contas de serviço**, crie uma conta, por exemplo `app-loja`. Não precisa dar papel nenhum. Abra a conta, vá em **Chaves > Adicionar chave > JSON** e guarde o arquivo. Ele é secreto: não coloque no GitHub nem mande para ninguém.
7. De volta ao Play Console, em **Usuários e permissões**, convide o e-mail dessa conta de serviço e dê duas permissões: **Ver dados financeiros, pedidos e respostas da pesquisa de cancelamento** e **Gerenciar pedidos e assinaturas**.

**No Supabase**

8. No **SQL Editor**, rode `nuvem/banco.sql` de novo.
9. Em **Edge Functions**, crie uma função pelo editor do site com o nome **`assinatura`**, apague o exemplo, cole o conteúdo de `nuvem/funcoes/assinatura.ts` e publique. Nos ajustes dela, **desligue a verificação de JWT**: a própria função confere quem está pedindo.
10. Em **Edge Functions > Secrets**, crie o segredo **`GOOGLE_CONTA`** e cole o conteúdo inteiro do arquivo JSON.

**Conferir**

11. No Play Console, em **Configurações > Teste de licença**, coloque seu e-mail. Instale o app pelo link do teste interno.
12. No **SQL Editor**, ligue a cobrança: `update public.plataforma set cobrar = true;`
13. Abra o app, toque em uma unidade fechada e assine. Para testador, a compra é de mentira e renova em minutos. Se algo falhar, veja os registros da função `assinatura` no Supabase.
14. Ainda não vai vender? Desligue: `update public.plataforma set cobrar = false;`

O que é grátis fica em `premium`, em `web/app.config.mjs`. Os outros comandos (dar acesso a alguém, contar assinantes, ver as perguntas mais erradas) estão no fim de `nuvem/banco.sql`.

O app instalado pelo APK do GitHub não mostra preços: a cobrança só funciona em quem instalou pela Play Store.

**Como funciona.** O app abre a compra; a função pergunta ao Google se o recibo vale, guarda em `compras` e libera o Premium. Renovação, cancelamento e reembolso são conferidos quando a pessoa abre o app, no máximo uma vez por dia. Uma assinatura vale para uma conta do app.

## 6. Play Store

**Teste fechado.** Conta pessoal criada depois de 13 de novembro de 2023 precisa de 12 testadores inscritos por 14 dias seguidos antes de pedir a produção. Convide de 15 a 20. Confirme a regra atual no Play Console.

**Conteúdo do app**

| Pergunta | Resposta para o modelo como ele está |
|---|---|
| Política de privacidade | o endereço do site terminado em `/privacidade/` |
| Anúncios | Não |
| Acesso ao app | tudo abre sem login; se a conta estiver ligada, crie uma para o Google testar |
| Excluir conta | o endereço terminado em `/excluir-conta/` |
| Compras no app | só se a assinatura estiver ligada |
| Interação entre usuários | Não |

**Segurança dos dados.** Sem conta: não coleta. Com conta: e-mail e identificador do usuário, histórico de compras, e atividade no app. Criptografado em trânsito, com pedido de exclusão, sem compartilhar com terceiros. Não marque localização, contatos, fotos nem áudio.

Confira cada resposta com o que o app faz de verdade: quem assina a declaração é o dono.

**App que fala de assunto do governo.** O Google exige duas coisas: indicar as fontes oficiais na descrição da loja e deixar claro que o app não representa o governo. Também não permite nome, ícone ou texto que pareçam oficiais. O modelo já mostra o aviso e as fontes em Ajustes; repita na descrição.

**Imagens:** ícone de 512 x 512, destaque de 1024 x 500 e de 4 a 8 capturas em pé.

**Antes de cada envio à loja:** `node confere.mjs --publicar`, e guarde o zip daquela versão.
