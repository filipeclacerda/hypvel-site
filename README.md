# hypvel — site

Landing page da hypvel em [hypvel.com](https://hypvel.com): produtos (HypeChat, HypeBot, desenvolvimento sob medida), clientes e contato.

## Desenvolvimento

```bash
npm ci
npm run check
```

Para ver a página localmente, sirva a raiz com qualquer servidor HTTP estático, por exemplo `python -m http.server 4173`.

## Publicação

O workflow `.github/workflows/pages.yml` valida os arquivos e publica no GitHub Pages a cada push na `main`. Só os arquivos listados no passo "Stage public site" e a pasta `assets/` são publicados.

Domínio: `hypvel.com`, configurado nas opções do Pages do repositório. DNS do apex com os registros A do GitHub Pages e `www` como CNAME para `filipeclacerda.github.io`.

Fonte: Geist e Geist Mono (Vercel), servidas de `assets/fonts/` sob a SIL Open Font License (`assets/fonts/OFL.txt`).

Regras de conteúdo em [AGENTS.md](AGENTS.md).
