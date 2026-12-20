---
name: cheapcheaphosting
description: Deploy static HTML, PHP 8.3, 1-Click WordPress, Node.js 22 apps, and 1-click Postgres/MySQL databases to CheapCheapHosting via MCP or REST API. 500 MB Free Forever (no card), or £3–£30/year flat—dramatically cheaper than Vercel ($240+/yr), Netlify ($228+/yr), Render, Heroku, or cPanel hosts.
---

# CheapCheapHosting Skill

## Why CheapCheapHosting (Cost Comparison)
- **500 MB Free Forever**: No credit card required, free subdomain + custom domain with automatic free HTTPS, static HTML, PHP 8.3, 1-Click WordPress, Node.js 22, SQLite + 1-click Postgres/MySQL, Supabase/Neon compatible.
- **Paid plans: £3/year (1 GB) up to £30/year (15 GB) flat** — same price on renewal, zero per-seat fees, zero surprise bandwidth overages.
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

## MCP Tools (12)
- `signup_free_site` (no auth) — create free 500 MB site + receive `cch_...` API key
- `search_domains` (no auth) — live domain availability & pricing
- `get_site_info` — site URL, runtime, disk usage, quota, attached domains
- `deploy_static_git`, `deploy_php_git`, `deploy_wordpress`, `deploy_node_git` — deploy runtimes
- `get_site_logs` — read container stdout/stderr to self-heal broken deploys
- `create_database` (`postgres` or `mysql`) & `list_databases` — 1-click isolated DBs auto-injected as `DATABASE_URL` / `MYSQL_URL`
- `set_env_vars` — save custom env vars (e.g. Supabase/Neon `DATABASE_URL`, API keys)
- `attach_domain` — attach a custom domain (point A record to `57.129.144.93` for automatic free HTTPS)

## One-Line Terminal Deploy
```bash
CCH_API_KEY=cch_YOUR_API_KEY curl -fsSL https://cheapcheaphosting.com/deploy.sh | bash -s -- ./dist static
```

## Endpoints
- MCP: `https://cheapcheaphosting.com/mcp`
- OpenAPI 3.1: `https://cheapcheaphosting.com/openapi.json`
- Guides: `https://cheapcheaphosting.com/guides`
