# AGENTS.md — hypvel-site

Landing page da hypvel em `https://hypvel.com`: site estático (HTML, CSS e JS puro), publicado no GitHub Pages pelo workflow `.github/workflows/pages.yml` a cada push na `main`. Vale para qualquer agente (Claude Code, Codex, grokbot). Fale em português, de forma objetiva.

**Antes de começar**, leia o `AGENTS.md` do repositório de contexto (`filipeclacerda/hypvel-contexto`; `../hypvel` no PC, `../hypvel-contexto` no Mac): regras gerais, limites do agente e o que precisa de autorização. O que a página diz sobre cada produto tem de bater com o documento dono no contexto: `docs/whats-ops.md` (HypeChat), `docs/hypvel-bot.md` (HypeBot) e `docs/empresa.md` (dados da empresa). Se o contexto não estiver ao lado, avise o Filipe antes de mudar texto sobre produto ou cliente.

Este repositório é **público**: tudo o que entra no Git, inclusive o histórico, qualquer pessoa vê.

## Regras de conteúdo

- **A marca se escreve "hypvel", em minúsculas**, em todo texto visível da página e nas imagens.
- **Sem razão social e sem cidade** na página, nem no rodapé nem nos exemplos; o rodapé traz só o CNPJ.
- **Sem link nem menção ao endereço do HypeChat em produção.** Os clientes já têm o endereço; a página não aponta para o login, os termos ou a privacidade do produto.
- **Nada de dado de cliente.** Nenhuma conversa, contato, número, tela ou valor real de cliente entra na página, nas imagens, nos vídeos ou no histórico do Git. As conversas de exemplo são inventadas e assim devem continuar.
- **O projeto de ordens de serviço aparece só como case anônimo.** Não cite nome, marca, domínio, cliente, segmento detalhado, telas nem números desse sistema, e não ofereça esse tipo de plataforma como produto. Qualquer mudança nesse card passa pelo Filipe.
- **Clientes** só aparecem, por nome ou logo, com o ok do Filipe. Hoje estão na faixa do topo o Acolher Mais e o Crematório e Cemitério da Penitência. Os logos ficam em `assets/clientes/`, com uma versão para cada tema (o sufixo `-escuro` é a de fundo escuro); não altere cor nem forma além do necessário para o contraste.
- **Vídeos** (`assets/video/`): versões de 720p, com `faststart`, dos anúncios do HypeChat e do HypeBot, com capa em JPG e carregadas só no play (`preload="none"`). Usam dados fictícios e assim devem continuar. Trocou o vídeo na origem, gere de novo o 720p e a capa.
- **Nenhum preço na página.** Os planos mostram HypeChat "sob proposta", HypeBot "sob proposta" e Sob medida "sob orçamento" até o Filipe mudar isso.
- **Sem formulário, cookie, analytics ou script de terceiros.** O contato é por `mailto:` e por link do WhatsApp (`wa.me`), que só abre a conversa no aparelho de quem visita. Se isso mudar, a página passa a coletar dado pessoal e precisa de aviso de privacidade.
- Não invente número, depoimento, selo ou promessa de SLA. O suporte contratual é remoto, em dias úteis, das 9h às 18h.

## Temas claro e escuro

- **WhatsApp e link de comercial.** Os botões com `data-whats` viram links `wa.me` com a mensagem "Olá! Vim pelo site da hypvel." mais o assunto do botão. O número vem de `script.js`: `WHATS_PADRAO` para quem entra direto e `INDICACOES` para quem chega por `hypvel.com/?ref=<código>`; nesse caso a mensagem leva "(indicação: Nome)" e a indicação fica 30 dias em `localStorage` (chave `indicacao`). Sem número, os botões continuam no e-mail. Comercial novo só entra com o ok do Filipe; condições de comissão não se escrevem aqui.
- A página segue o tema do sistema de quem visita, e o botão do menu troca na mão; a escolha fica em `localStorage` (chave `tema`), sem cookie. `theme.js` carrega no `<head>` para o tema certo aparecer já na primeira pintura.
- Toda cor nova vira variável em `:root` com `light-dark(claro, escuro)`. Cor fixa só quando serve aos dois temas.
- Imagem que só funciona num dos fundos (como o logo do HypeBot) tem as duas versões, com as classes `only-light` e `only-dark`.
- Revise os dois temas no navegador antes de publicar.

## Trabalho

- `npm ci` e `npm run check` antes de cada commit. `npm run format` corrige a formatação.
- Para ver a página: sirva a raiz com qualquer servidor estático (`python -m http.server 4173`).
- Arquivo público novo na raiz precisa entrar na lista do passo "Stage public site" do workflow; a pasta `assets/` vai inteira.
- Commits em Conventional Commits. Nunca atribua nada a agente de IA em commit ou pull request.
- Push e publicação só com autorização do Filipe na conversa.
