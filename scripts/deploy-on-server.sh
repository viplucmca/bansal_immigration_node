#!/usr/bin/env bash
# Run on the deployment host after rsync (also invoked from GitHub Actions).
set -euo pipefail

shopt -s expand_aliases
# shellcheck source=/dev/null
source ~/.bashrc 2>/dev/null || true

APP_NAME="${PM2_APP_NAME:-staging-app}"
PORT="${APP_PORT:-3001}"
HEALTH_URL="http://127.0.0.1:${PORT}/study-australia/admission-in-australia"

ensure_env_file=".env.local"
[ -f "$ensure_env_file" ] || ensure_env_file=".env"
[ -f "$ensure_env_file" ] || touch "$ensure_env_file"
if ! grep -qE '^ADMIN_SESSION_SECRET=.{16,}' "$ensure_env_file" 2>/dev/null; then
  echo "ADMIN_SESSION_SECRET=$(openssl rand -base64 32 | tr -d '\n')" >>"$ensure_env_file"
fi
if ! grep -qE '^SITE_URL=https?://' "$ensure_env_file" 2>/dev/null; then
  site_url="${PUBLIC_SITE_URL:-https://staging.bansallawyers.com.au}"
  echo "SITE_URL=$site_url" >>"$ensure_env_file"
fi

# Stop before build so a running Next server is not serving a half-written .next output.
pm224 stop "$APP_NAME" 2>/dev/null || true

npm11 install
export NODE_OPTIONS="${NODE_OPTIONS:---max-old-space-size=4096}"
next24 build

npm11 install pm2

if pm224 describe "$APP_NAME" >/dev/null 2>&1; then
  pm224 delete "$APP_NAME" 2>/dev/null || true
fi
pm224 start ecosystem.config.cjs

ok=0
for _ in 1 2 3 4 5 6 7 8 9 10; do
  if curl -sf -o /dev/null "$HEALTH_URL"; then
    ok=1
    break
  fi
  sleep 3
done

if [ "$ok" -ne 1 ]; then
  echo "Deploy health check failed for $HEALTH_URL" >&2
  pm224 logs "$APP_NAME" --lines 40 --nostream || true
  exit 1
fi

echo "Deploy OK: $HEALTH_URL"