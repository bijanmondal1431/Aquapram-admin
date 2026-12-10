#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/.."

if ! command -v pm2 >/dev/null 2>&1; then
  echo "PM2 is missing. Run: npm install -g pm2" >&2
  exit 1
fi

if [[ ! -f .env.production.local && ! -f .env.production && ! -f .env.local && ! -f .env ]]; then
  echo "Create .env.production.local from .env.example before deploying." >&2
  exit 1
fi

# Build tools are required even when the shell has NODE_ENV=production.
npm ci --include=dev
NODE_ENV=production npm run build
pm2 startOrRestart ecosystem.config.cjs --env production --update-env
pm2 save
pm2 status
