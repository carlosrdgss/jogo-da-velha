#!/usr/bin/env bash
# Publica um build (zip) na branch gh-pages (GitHub Pages) — PGC seção 6.
# Uso: publicar-pages.sh <arquivo.zip> <producao|staging> <mensagem do commit>
# Produção fica na raiz do site; staging em /staging/.
set -euo pipefail

ZIP="$(realpath "$1")"
DESTINO="$2"
MENSAGEM="$3"

git clone -q --depth 1 --branch gh-pages \
  "https://x-access-token:${GH_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" site
cd site

if [ "$DESTINO" = "staging" ]; then
  rm -rf staging
  mkdir staging
  unzip -q "$ZIP" -d staging
else
  # Troca tudo da raiz, preservando o staging e os arquivos de controle.
  find . -mindepth 1 -maxdepth 1 ! -name .git ! -name staging ! -name .nojekyll -exec rm -rf {} +
  unzip -q "$ZIP" -d .
fi

git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -A
git commit -q -m "$MENSAGEM" || echo "Nada mudou no site."
git push -q origin gh-pages
