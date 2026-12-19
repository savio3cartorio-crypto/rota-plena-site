#!/usr/bin/env bash
# Gera o site estático e atualiza os branches "publicado" (arquivos soltos + .htaccess)
# e "pacote" (site.zip), sempre em avanço rápido.
set -euo pipefail
cd "$(dirname "$0")/.."
REMOTE_URL="$(git remote get-url origin)"
AUTHOR_NAME="$(git config user.name || echo 'savio3cartorio-crypto')"
AUTHOR_EMAIL="$(git config user.email || echo '266870693+savio3cartorio-crypto@users.noreply.github.com')"
SHORT_SHA="$(git rev-parse --short HEAD)"
STAMP="$(date -u '+%Y-%m-%d %H:%M UTC')"

rm -rf out .next
npx next build
test -f out/index.html
test -f out/.htaccess

TMP_PUB="$(mktemp -d)"
TMP_PKG="$(mktemp -d)"
trap 'rm -rf "$TMP_PUB" "$TMP_PKG"' EXIT

# 1) Branch publicado (arquivos estáticos prontos para o public_html / Auto Deployment da Hostinger)
git clone -q --depth 1 --branch publicado "$REMOTE_URL" "$TMP_PUB"
find "$TMP_PUB" -mindepth 1 -maxdepth 1 ! -name '.git' -exec rm -rf {} +
cp -a out/. "$TMP_PUB/"
(
  cd "$TMP_PUB"
  git add -A
  if git diff --cached --quiet; then
    echo "Nada mudou no branch publicado."
  else
    git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" \
      commit -qm "Publicação: $SHORT_SHA ($STAMP)"
    git push -q origin publicado
    echo "Branch publicado atualizado."
  fi
)

# 2) Branch pacote (site.zip compatível com implantação por arquivo)
git clone -q --depth 1 --branch pacote "$REMOTE_URL" "$TMP_PKG"
rm -f "$TMP_PKG/site.zip"
(cd out && zip -qr "$TMP_PKG/site.zip" .)
(
  cd "$TMP_PKG"
  git add -A
  if git diff --cached --quiet; then
    echo "Nada mudou no branch pacote."
  else
    git -c user.name="$AUTHOR_NAME" -c user.email="$AUTHOR_EMAIL" \
      commit -qm "Pacote: $SHORT_SHA ($STAMP)"
    git push -q origin pacote
    echo "Branch pacote atualizado."
  fi
)
