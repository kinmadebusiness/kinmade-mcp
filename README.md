# Kinmade Checks – MCP server

Read-only verification tools for AI agents (Claude, Cursor, any MCP client): no account, no API key, no data stored.

> **Status: pre-release.** The hosted endpoint is being published (MCPize marketplace). This repository contains the public documentation, client configuration and examples. The endpoint URL will be added here as soon as it is live.

## Tools

| Tool | What it does |
|---|---|
| `check_email` / `check_emails` (≤100) | Syntax + public DNS (MX/A/SPF), disposable-domain, role-account, free-provider and typo flags. **Never contacts the recipient's mail server and cannot prove a mailbox exists** – it tells whether the *domain* can receive mail. |
| `check_domain` / `check_domains` (≤20) | Registered or available, registrar, registration/expiry dates, status, nameservers, DNSSEC – from the official RDAP registries. Registrant data is never returned. |
| `website_health` | One page: HTTP status, redirects, TLS expiry, security headers, robots.txt/sitemap, basic SEO metadata, score /100. Private/internal addresses are refused. |
| `search_jobs` | Open positions from public career-site APIs: Greenhouse, Lever (global/EU), Ashby, SmartRecruiters, Personio, Recruitee. Filter by keyword, country, remote. |

All tools are annotated `readOnlyHint: true`. Full parameters and output fields: [docs/tools.md](docs/tools.md).

## Use it

Remote (Streamable HTTP) client configuration – replace the URL with the one announced in the *Status* section once live:

```json
{ "mcpServers": { "kinmade-checks": { "url": "https://<endpoint>/mcp" } } }
```

More clients and a Python / Node / curl example: [docs/clients.md](docs/clients.md) and [examples/](examples/).

## Privacy and behaviour

See [docs/privacy.md](docs/privacy.md). In short: for email checks only the **domain** goes to a public DNS-over-HTTPS resolver; the part before `@` never leaves the server. Nothing is stored beyond the standard runtime logs of the hosting platform. Job data comes from endpoints that companies publish for their own career pages (no login, no proxy, no anti-bot bypass).

Results are informational and may be incomplete; they are not legal, deliverability or security advice.

## Support

Open an issue on this repository. License: [MIT](LICENSE).
