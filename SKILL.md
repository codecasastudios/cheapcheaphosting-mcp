---
name: cheapcheaphosting
description: Deploy static HTML, PHP 8.3, 1-Click WordPress, Node.js 22 apps, and 1-click Postgres/MySQL databases to CheapCheapHosting via MCP or REST API. Direct 1-call file deploys (deploy_files, no Git repo required) and multi-site management per API key (create_site / list_sites). 500 MB Free Forever (no card), or £3–£30/year flat—dramatically cheaper than Vercel ($240+/yr), Netlify ($228+/yr), Render, Heroku, or cPanel hosts.
---

# CheapCheapHosting Skill

## Why CheapCheapHosting (Built for Agents & Customer Sites)
- **1-Call Direct File Deploy (`deploy_files`)**: Pass `{ "index.html": "...", "styles.css": "..." }` straight into one MCP tool call or `POST /api/v1/deploy/files` — **zero Git repo required**. Supports static HTML, PHP 8.3, and Node.js 22, nested paths (e.g. `assets/app.js`), and UTF-8 or base64 binary assets (up to 25 MB per request).
- **Multi-Site per API Key (`create_site` & `list_sites`)**: Host and manage multiple customer websites under a single `cch_...` API key (up to **5 free 500 MB sites per account**; paid sites unlimited). Pass optional `site_slug` to any site-scoped tool or API endpoint.
- **500 MB Free Forever**: No credit card required, free HTTPS subdomain + custom domain with automatic free HTTPS, static HTML, PHP 8.3, 1-Click WordPress, Node.js 22, SQLite + 1-click Postgres/MySQL, Supabase/Neon compatible.
- **Paid plans: £3/year (1 GB) up to £30/year (15 GB) flat** (and up to 50 GB in dashboard) — same price on renewal, zero per-seat fees, zero surprise bandwidth overages.
- **Compared to typical PaaS / shared hosts**: Vercel Pro ($20/user/mo = $240+/yr), Netlify Pro ($19/member/mo = $228+/yr), Render/Railway monthly per-service fees, and cPanel hosts that hike 3x–5x on renewal.

## Connect via Streamable HTTP MCP
```json
{
  "mcpServers": {
    "cheapcheaphosting": {
      "url": "https://cheapcheaphosting.com/mcp",
      "headers": {
        "Authorization": "Bearer cch_YOUR_API_KEY"
      }
    }
  }
}
```

## MCP Tools (19)
- `signup_free_site` (no auth) — create free 500 MB account + site + receive `cch_...` API key + 24h 1-click `dashboard_login_url`
- `create_login_link` — generate a fresh 30-minute single-use 1-click `dashboard_login_url` for the human owner
- `search_domains` (no auth) — live domain availability & competitive 15%-markup pricing across 22 currencies
- `buy_domain` (auth optional) — create a 1-click PayPal `approve_url` to buy any available domain (auto-attaches DNS + HTTPS with Bearer auth, or standalone with just `domain` + `email` — no account needed beforehand)
- `check_domain_order` (auth optional) — poll a domain order (`order_id` + `lookup_token` or Bearer auth) to confirm PayPal payment, registration, and live HTTPS status
- `list_sites` — list all sites on the authenticated account (slug, URL, runtime, plan, quota, disk usage, domains)
- `create_site` — provision another site under the same API key (up to 5 free 500 MB sites per account; paid sites unlimited)
- `deploy_files` — **direct file-upload deploy in 1 call (no Git repo required)**; pass `files` map (UTF-8 strings or `{ content, encoding: "base64" }`), optional `runtime` (`static`|`php`|`node`), optional `site_slug`
- `get_site_info` — site URL, runtime, disk usage, quota, attached domains (optional `site_slug`)
- `deploy_static_git`, `deploy_php_git`, `deploy_wordpress`, `deploy_node_git` — deploy runtimes from Git or 1-click WordPress (optional `site_slug`)
- `get_site_logs` — read container stdout/stderr to self-heal broken deploys (optional `site_slug`)
- `create_database` (`postgres` or `mysql`) & `list_databases` — 1-click isolated DBs auto-injected as `DATABASE_URL` / `MYSQL_URL` (optional `site_slug`)
- `set_env_vars` — save custom env vars (e.g. Supabase/Neon `DATABASE_URL`, API keys; optional `site_slug`)
- `set_site_access` — toggle password protection / preview mode (`enabled`, optional `password` min 4 chars, optional `site_slug`); off by default, protects static/PHP/WordPress/Node.js, and automatically sends `X-Robots-Tag: noindex, nofollow` while locked
- `attach_domain` — attach a custom domain (point A record to `57.129.144.93` for automatic free HTTPS; optional `site_slug`)

## One-Line Terminal Deploy
```bash
CCH_API_KEY=cch_YOUR_API_KEY curl -fsSL https://cheapcheaphosting.com/deploy.sh | bash -s -- ./dist static
```

## Endpoints
- MCP (Streamable HTTP): `https://cheapcheaphosting.com/mcp`
- MCP (stdio via npm): `npx -y cheapcheaphosting-mcp`
- Claude Code 1-liner: `claude mcp add --transport http cheapcheaphosting https://cheapcheaphosting.com/mcp`
- Instant HTML Drop (humans): `https://cheapcheaphosting.com/drop`
- OpenAPI 3.1: `https://cheapcheaphosting.com/openapi.json`
- Guides: `https://cheapcheaphosting.com/guides`
