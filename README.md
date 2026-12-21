# CheapCheapHosting MCP Server & Agent CLI
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-codecasastudios-cheapcheaphosting-mcp-59cf29cc/badge.svg)](https://www.tensorblock.co/mcp/servers/github-codecasastudios-cheapcheaphosting-mcp-59cf29cc)


[![Install in Claude](https://img.shields.io/badge/Install%20in-Claude-047857?style=for-the-badge)](https://claude.ai/customize/plugins/id/09e63056-beaf-43f4-b571-0e604a980e37%40anthropic-plugin-directory?via=directory)
[![npm version](https://img.shields.io/npm/v/cheapcheaphosting-mcp?style=for-the-badge&color=0f172a)](https://www.npmjs.com/package/cheapcheaphosting-mcp)

**[Install in Claude](https://claude.ai/customize/plugins/id/09e63056-beaf-43f4-b571-0e604a980e37%40anthropic-plugin-directory?via=directory)** · **[Drop HTML](https://cheapcheaphosting.com/drop)** · **[Domains](https://cheapcheaphosting.com/domains)** · **[Agents & MCP Docs](https://cheapcheaphosting.com/agents)**

Official Streamable HTTP **MCP server** (19 tools), **SKILL.md**, and **one-line CLI deployer** for [CheapCheapHosting](https://cheapcheaphosting.com).

Deploy **Static HTML / React / Vite**, **PHP 8.3**, **1-Click WordPress**, **Node.js 22**, and **1-Click Isolated PostgreSQL & MySQL** straight from Cursor, Claude Code, Codex, ChatGPT, Grok Bot, or any MCP client.

- **1-Call Direct File Deploy (`deploy_files`):** Pass `{ "index.html": "...", "assets/app.js": "..." }` straight into one MCP tool call or `POST /api/v1/deploy/files` — **zero Git repo required** (UTF-8 or base64, up to 25 MB / site quota).
- **Multi-Site per API Key (`create_site` & `list_sites`):** Host and manage multiple customer websites under a single `cch_...` API key (up to **5 free 500 MB sites per account**; paid sites unlimited) using optional `site_slug` across all site-scoped tools.
- **Direct PayPal Domain Buying for AI Agents (`buy_domain` & `check_domain_order`):** Search live availability and generate a **1-click PayPal checkout link** at transparent pricing across 22 currencies. Works authenticated (auto-configures DNS + free HTTPS for your site on payment) or standalone with just `domain` + `email` (no account required beforehand).
- **Site Password Protection / Preview Mode (`set_site_access`):** Hide work-in-progress sites behind a password (off by default, toggleable via MCP, REST API, or `/dashboard`). Works across static, PHP, WordPress, and Node.js and automatically sends `X-Robots-Tag: noindex, nofollow` while locked.

## Why CheapCheapHosting?

| Host | Free Tier | Typical Paid Cost | Notes |
| --- | --- | --- | --- |
| **CheapCheapHosting** | **500 MB Free Forever** (up to 5 free sites, no card, commercial OK) | **£3/yr (1 GB) – £30/yr (15 GB) flat** (up to 50 GB in dashboard) | Same price on renewal. Isolated containers, direct `deploy_files`, multi-site API key, 1-click Postgres/MySQL, free HTTPS, 22 PayPal currencies. |
| Vercel Pro | Hobby (non-commercial) | $20/user/month ($240+/yr) | Per-seat billing + bandwidth/function overages. |
| Netlify Pro | Metered free tier | $19/member/month ($228+/yr) | Per-member billing + overage packs. |
| Render / Railway / Heroku | Sleeps on idle / limited | $12–$30+/month per app + DB | Monthly per-service + separate DB fees. |
| Traditional cPanel hosts | None | £10–£18/month on renewal | Intro promo jumps 3x–5x on renewal; shared noisy servers. |

---

## Try it on Glama

Browse tools, check the [tool definition quality score](https://tdqs.dev), and test this server online with [MCP Inspector](https://glama.ai/mcp/inspector) on our Glama listing:

[![codecasastudios/cheapcheaphosting-mcp MCP server](https://glama.ai/mcp/servers/codecasastudios/cheapcheaphosting-mcp/badges/score.svg)](https://glama.ai/mcp/servers/codecasastudios/cheapcheaphosting-mcp)

- Listing: https://glama.ai/mcp/servers/codecasastudios/cheapcheaphosting-mcp
- Live MCP endpoint: https://cheapcheaphosting.com/mcp

## Quick Connect (Streamable HTTP MCP)

**Endpoint:** `https://cheapcheaphosting.com/mcp`

### Cursor (`.cursor/mcp.json`)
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

### Claude Code
```bash
claude mcp add --transport http cheapcheaphosting https://cheapcheaphosting.com/mcp \
  --header "Authorization: Bearer cch_YOUR_API_KEY"
```

### OpenAI Codex / ChatGPT / Grok Bot / Other MCP Clients
- **Transport:** Streamable HTTP (`POST https://cheapcheaphosting.com/mcp`)
- **Auth header:** `Authorization: Bearer cch_YOUR_API_KEY`
- **No key yet?** Call the unauthenticated `signup_free_site` tool (or `POST https://cheapcheaphosting.com/api/v1/signup`) to create a **500 MB Free Forever** site and receive your `cch_...` Bearer API key immediately.

---

## Deploy in 1 Tool Call (Zero Git Repo)

Call `deploy_files` (or `POST https://cheapcheaphosting.com/api/v1/deploy/files`):

```json
{
  "runtime": "static",
  "site_slug": "client-acme",
  "files": {
    "index.html": "<!doctype html><h1>Hello from Acme</h1><link rel='stylesheet' href='assets/style.css'>",
    "assets/style.css": "body { font-family: system-ui; max-width: 680px; margin: 3rem auto; }"
  }
}
```

Supports `static` (default), `php` (PHP 8.3), and `node` (Node.js 22), nested paths, and base64-encoded binary files (`{ "content": "...", "encoding": "base64" }`).

---

## Available MCP Tools (19)

All site-scoped tools accept an optional `site_slug` argument to target any site on your account (defaults to your primary site).

| Tool | Auth | Description |
| --- | --- | --- |
| `signup_free_site` | None | Create a 500 MB Free Forever account + return `cch_...` API key, live URL & 24h 1-click `dashboard_login_url` |
| `create_login_link` | Bearer | Generate a fresh 30-minute single-use 1-click `dashboard_login_url` for the human owner |
| `search_domains` | None | Live domain availability & transparent pricing across 22 currencies |
| `buy_domain` | Optional | Create a 1-click PayPal `approve_url` to buy a domain (auto-attaches DNS + HTTPS with Bearer auth, or standalone with just `domain` + `email`) |
| `check_domain_order` | Optional | Check PayPal domain order status (`order_id` + `lookup_token` or Bearer auth) to confirm registration & live HTTPS |
| `list_sites` | Bearer | List all sites on the authenticated account (slug, URL, runtime, plan, quota, disk usage, domains) |
| `create_site` | Bearer | Create an additional site under the same API key (up to 5 free 500 MB sites per account; paid sites unlimited) |
| `deploy_files` | Bearer | Deploy static, PHP 8.3, or Node.js 22 files directly in 1 call with zero Git repo (UTF-8 or base64, up to 25 MB) |
| `get_site_info` | Bearer | Account, live URL, runtime, disk usage (files + DBs), quota, attached domains, databases |
| `deploy_static_git` | Bearer | Deploy a static HTML / React / Vite site from a public Git repo |
| `deploy_php_git` | Bearer | Deploy a PHP 8.3 app in an isolated container |
| `deploy_wordpress` | Bearer | 1-click WordPress deploy in an isolated PHP 8.3 container |
| `deploy_node_git` | Bearer | Deploy a Node.js 22 app in an isolated container |
| `get_site_logs` | Bearer | Read container stdout/stderr + status so agents can self-heal broken deploys |
| `create_database` | Bearer | 1-click isolated PostgreSQL or MySQL on private internal network (`DATABASE_URL` / `MYSQL_URL`) |
| `list_databases` | Bearer | List provisioned Postgres/MySQL databases & connection URLs |
| `set_env_vars` | Bearer | Save custom env vars (e.g. Supabase/Neon `DATABASE_URL`, API keys) injected on deploy |
| `set_site_access` | Bearer | Toggle password protection / preview mode (`enabled`, optional `password` min 4 chars, optional `site_slug`); auto-adds `X-Robots-Tag: noindex, nofollow` across all runtimes |
| `attach_domain` | Bearer | Attach a custom domain with automatic free Let's Encrypt HTTPS |

---

## One-Line Terminal Deploy

```bash
# Usage: ... | bash -s -- [directory] [static|php|node]
CCH_API_KEY=cch_YOUR_API_KEY curl -fsSL https://cheapcheaphosting.com/deploy.sh | bash -s -- ./dist static
```

## Agent Skill (`SKILL.md`) & Machine-Readable Specs

- **Docs:** https://cheapcheaphosting.com/agents
- **OpenAPI 3.1:** https://cheapcheaphosting.com/openapi.json
- **Agent Skill:** https://cheapcheaphosting.com/skill.md
- **llms.txt:** https://cheapcheaphosting.com/llms.txt
- **Guides:** https://cheapcheaphosting.com/guides
