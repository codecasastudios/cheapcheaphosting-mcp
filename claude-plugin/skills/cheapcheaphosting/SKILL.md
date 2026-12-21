---
name: cheapcheaphosting
description: Create HTTPS websites, deploy static/Node.js/PHP/WordPress apps, manage Postgres or MySQL databases and environment variables, and search or register custom domains via CheapCheapHosting (https://cheapcheaphosting.com).
---

# CheapCheapHosting

Use the `cheapcheaphosting` MCP server (`https://cheapcheaphosting.com/mcp`) when a user wants to launch a website, deploy code, inspect hosting logs, provision a database, or search and buy a custom domain on CheapCheapHosting.

## Example user requests
- "Set me up a website using cheapcheaphosting.com"
- "Deploy this HTML landing page to CheapCheapHosting"
- "Buy me a web domain through cheapcheaphosting.com"
- "Check if myproject.com is available and how much it costs"
- "Provision a Postgres database and set my environment variables"

## Workflows

### 1. Create a new website
1. Ask the user for their preferred subdomain slug (e.g. `my-site` -> `https://my-site.cheapcheaphosting.com`) and email address if they have not provided them. Never invent a real user's email address.
2. Call `signup_free_site` with `email`, a strong generated `password` (at least 8 characters), and `slug` (plus optional `broughtDomain`).
3. Share the live HTTPS URL and the single-use `dashboard_login_url` so the user can open their dashboard with one click to set their own password, attach a domain, or manage storage. Never expose or log secrets unnecessarily.
4. If the user already has an authenticated account and wants another site, call `create_site` instead.

### 2. Deploy code and debug
- **Direct file deploy (no Git repo needed):** Call `deploy_files` with a map of relative file paths to file contents (e.g. `{ "index.html": "..." }`) and optional `runtime` (`static`, `node`, or `php`).
- **Git repository deploy:** Call `deploy_static_git`, `deploy_node_git`, or `deploy_php_git` with a public HTTPS `gitUrl`.
- **WordPress:** Call `deploy_wordpress` for a 1-click isolated PHP 8.3 WordPress container.
- **Inspect status and logs:** Call `list_sites`, `get_site_info`, or `get_site_logs` to check URLs, quota usage, attached domains, and container stdout/stderr logs.

### 3. Databases, environment variables, and preview passwords
- Call `create_database` (`engine`: `"postgres"` or `"mysql"`) and `list_databases` to provision and inspect private databases.
- Call `set_env_vars` to save or clear custom environment variables on a site.
- Call `set_site_access` to turn development password protection on or off.

### 4. Search, buy, and attach a custom domain
1. Call `search_domains` with the user's query (and optional `currency`, e.g. `GBP`, `USD`, `EUR`) to show live availability and registration pricing.
2. When the user confirms they want to buy an available domain, call `buy_domain` with `domain` (and optional `email`, `currency`, `site_slug`).
3. Present the returned PayPal `approve_url` and `order_id` clearly. **Never claim the domain is already registered or paid for** until the user completes PayPal checkout and `check_domain_order` confirms completion.
4. If the user already owns a domain elsewhere, call `attach_domain` and provide the required DNS A record for automatic HTTPS.

## Boundaries and safety
- Do not activate this skill for unrelated requests (travel, email, general coding questions without hosting or domains).
- Do not delete sites, overwrite production files unexpectedly, or expose sensitive account credentials without explicit user confirmation.
- Do not claim a payment or domain registration succeeded without verified tool output from `check_domain_order`.
