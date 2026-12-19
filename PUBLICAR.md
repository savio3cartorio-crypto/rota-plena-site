# Como atualizar e publicar o Rota Plena

## Onde fica cada conteúdo
- Artigos e crônicas: `app/data/cms/articles.json` (texto com `## Subtítulo` e imagens em Markdown) e organização editorial em `app/data/editorial.ts`.
- Diários públicos: `app/data/cms/diaries.json`.
- Texto da página Sobre: `app/data/cms/site_content.json`.
- Lugares visitados no mapa: `public/lugares-visitados.csv` (apenas `visitado = SIM`).
- Roteiros: `app/data/routes-catalog.json` (só entram no ar os `slug` listados em `app/data/roteiros-percorridos.ts`).

## Publicação automática (GitHub Actions)
A cada push no branch `main`, o workflow `.github/workflows/deploy.yml`:
1. Instala as dependências (`npm ci`) e gera o site estático (`npx next build` em `out/`, incluindo `public/.htaccess`).
2. Atualiza automaticamente o branch **`publicado`** com os arquivos estáticos prontos para o `public_html` da Hostinger.
3. Atualiza automaticamente o branch **`pacote`** com `site.zip` (preservando `LEIA.md`).

Na Hostinger (**hPanel → Avançado → Git**), mantenha o repositório `savio3cartorio-crypto/rota-plena-site` conectado ao branch **`publicado`** com **Auto Deployment** ativo — assim, todo push na `main` publica o site automaticamente.

## Gerar ou publicar manualmente (opcional)
Se quiser testar ou gerar localmente com Node.js 22+:
```bash
npm ci
npm run build
```
Ou para atualizar manualmente os branches `publicado` e `pacote`:
```bash
bash scripts/publicar.sh
```

O `.htaccess` (HTTPS, remoção de `www`, cache, página 404, redirecionamentos de endereços antigos e bloqueio de `/.git`) fica em `public/.htaccess` e entra automaticamente no build.

## Fora desta versão
Login, área de membros, painel admin, diários privados e envio de depoimentos precisam de backend (PHP + MySQL no plano atual, ou Node.js nos planos Business/Cloud).
