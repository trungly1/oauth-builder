# Lightspeed OAuth 2.0 Builder

Client-side tools for building OAuth 2.0 authorization URLs and cURL commands for Lightspeed Restaurant APIs.

**No data leaves the browser** — all encoding, PKCE generation, and JWT decoding happens locally.

## Tools

| Tool | Route | Auth Flow |
|------|-------|-----------|
| **K-Series** (default) | `#/k-series` | OAuth 2.0 Authorization Code Grant (V2 clients, scopes, no PKCE) |
| **L-Series** | `#/l-series` | OAuth 2.0 Authorization Code Grant + PKCE (SHA-256) |

## Project Structure

```
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Router + product switcher nav
│   ├── KSeriesBuilder.jsx    # K-Series OAuth builder
│   └── LSeriesBuilder.jsx    # L-Series OAuth builder (PKCE)
├── index.html
├── vite.config.js
├── package.json
├── Dockerfile
├── docker-compose.yml
├── .gitignore
└── .dockerignore
```

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Docker

```bash
docker compose up -d --build
# → http://localhost:3000
```

## Cloudflare Pages

1. Push to GitHub
2. Cloudflare dashboard → Workers & Pages → Create → Pages
3. Connect repo, set:
   - **Framework preset**: React (Vite)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Deploy

## Routes

Uses hash-based routing for Cloudflare Pages / static hosting compatibility:

- `https://your-domain.com/#/k-series` — K-Series builder (default)
- `https://your-domain.com/#/l-series` — L-Series builder

## Notes

- K-Series tool is for V2 API clients only (client IDs starting with `devp-v2-`)
- L-Series tool generates PKCE code verifier/challenge pairs using Web Crypto API
- All processing is client-side; no backend, no API calls, no data stored
- Unofficial tools — refer to official documentation for each product

## Links

- [K-Series Auth Docs](https://api-portal.lsk.lightspeed.app/quick-start/authentication/authorization-overview)
- [L-Series Auth Docs](https://developers.lightspeedhq.com/resto-api/authentication/authentication)
