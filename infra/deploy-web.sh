#!/usr/bin/env bash
# Build do frontend e publicação em S3 + invalidação do CloudFront.
#
# Requisitos:
#   - AWS CLI v2 autenticada (perfil/variável de ambiente)
#   - BUCKET e DISTRIBUTION_ID definidos
#
# Uso:
#   BUCKET=meu-bucket DISTRIBUTION_ID=E123ABC infra/deploy-web.sh
#
# O CloudFront deve ter:
#   - behavior /api/* -> ALB, com function que remove o prefixo /api
#   - default behavior -> S3 (OAC), com fallback do SPA
set -euo pipefail

: "${BUCKET:?defina BUCKET (ex.: meu-bucket-frontend)}"
: "${DISTRIBUTION_ID:?defina DISTRIBUTION_ID}"

API_BASE_URL="${VITE_API_URL:-/api}"

if ! command -v aws >/dev/null 2>&1; then
  echo "erro: AWS CLI não encontrada no PATH" >&2
  exit 1
fi

cd "$(dirname "$0")/../web/frontend"

npm ci
VITE_API_URL="$API_BASE_URL" npm run build

# Assets com hash: cache longo e imutável.
aws s3 sync dist/ "s3://$BUCKET" --delete \
  --exclude "index.html" \
  --cache-control "public,max-age=31536000,immutable"

# index.html: sempre revalidado, para apontar para os assets novos.
aws s3 cp dist/index.html "s3://$BUCKET/index.html" \
  --cache-control "no-cache,no-store,must-revalidate" \
  --content-type "text/html; charset=utf-8"

# Só o que não tem hash precisa de invalidação.
aws cloudfront create-invalidation \
  --distribution-id "$DISTRIBUTION_ID" \
  --paths "/index.html" "/"

echo "deploy concluído: s3://$BUCKET (CloudFront $DISTRIBUTION_ID)"
