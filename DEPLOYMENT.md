# Lightsail deployment

Use Node.js 22 (`nvm install && nvm use`) and install PM2 with `npm install -g pm2`.

On first deployment, copy `.env.example` to `.env.production.local` if it does
not already exist. The public API setting is `API_END_POINT`; it defaults to
`https://api.aquapram.in/api/v1` in production. Keep the backend available before
building this app. Keep credentials out of GitHub.

```bash
npm run deploy
```

This installs dependencies, builds the app, and starts/restarts PM2 process
`aquapram-admin` on `127.0.0.1:3001`. A failed install/build stops deployment
before the PM2 restart. The committed lockfile is used by `npm ci` for
repeatable dependency installation.

Configure Nginx to forward `admin.aquapram.in` to that address. The backend
repository contains the shared Nginx configuration and full setup instructions
in `deployment/nginx.conf` and `DEPLOYMENT.md`.

For updates, run `git pull --ff-only origin main`, then `npm run deploy`.
Rebuild after changing the API URL. Updates run in place and may briefly
interrupt service. Existing `.env.production.local` values override
`.env.production`, `.env.local`, and `.env` values.

Run `pm2 startup`, execute its printed sudo command, then `pm2 save` once on
the server to enable restart after reboot. Use `pm2 logs aquapram-admin` to
diagnose errors. Check login and product editing after deployment.
