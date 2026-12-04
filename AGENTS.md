# AGENTS.md — hypvel-site

Landing page da hypvel em `https://hypvel.com`: site estático (HTML, CSS e JS puro), publicado no GitHub Pages pelo workflow `.github/workflows/pages.yml` a cada push na `main`. O contexto da empresa fica na pasta `hypvel/` (`AGENTS.md` e `docs/`).

## Regras de conteúdo

- **A marca se escreve "hypvel", em minúsculas**, em todo texto visível da página e nas imagens.
- **Sem razão social e sem cidade** na página, nem no rodapé nem nos exemplos; o rodapé traz só o CNPJ.
- **Sem link nem menção ao endereço do HypeChat em produção.** Os clientes já têm o endereço; a página não aponta para o login, os termos ou a privacidade do produto.
- **Nada de dado de cliente.** Nenhuma conversa, contato, número, tela ou valor real de cliente entra na página, nas imagens, nos vídeos ou no histórico do Git. As conversas de exemplo são inventadas e assim devem continuar.
- **O projeto de ordens de serviço aparece só como case anônimo.** Não cite nome, marca, domínio, cliente, segmento detalhado, telas nem números desse sistema, e não ofereça esse tipo de plataforma como produto. Qualquer mudança nesse card passa pelo Filipe.
- **Clientes** só aparecem, por nome ou logo, depois que o Filipe confirmar a autorização de uso. Os logos vão em `assets/clientes/`.
- **Vídeos** (`assets/video/`): versões de 720p, com `faststart`, dos anúncios do HypeChat e do HypeBot, com capa em JPG e carregadas só no play (`preload="none"`). Usam dados fictícios e assim devem continuar. Trocou o vídeo na origem, gere de novo o 720p e a capa.
- **Nenhum preço na página.** Os planos mostram HypeChat "sob proposta", HypeBot "sob proposta" e Sob medida "sob orçamento" até o Filipe mudar isso.
- **Sem formulário, cookie, analytics ou script de terceiros.** O contato é por `mailto:`. Se isso mudar, a página passa a coletar dado pessoal e precisa de aviso de privacidade.
- Não invente número, depoimento, selo ou promessa de SLA. O suporte contratual é remoto, em dias úteis, das 9h às 18h.

## Trabalho

- `npm ci` e `npm run check` antes de cada commit. `npm run format` corrige a formatação.
- Para ver a página: sirva a raiz com qualquer servidor estático (`python -m http.server 4173`).
- Arquivo público novo na raiz precisa entrar na lista do passo "Stage public site" do workflow; a pasta `assets/` vai inteira.
- Commits em Conventional Commits. Nunca atribua nada a agente de IA em commit ou pull request.
- Push e publicação só com autorização do Filipe na conversa.
