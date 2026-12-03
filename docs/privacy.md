# Privacy and behaviour

- **No account, no API key, no stored data.** Requests are not persisted by the server; the hosting platform keeps its standard runtime logs.
- **Email**: only the *domain* is sent to a public DNS-over-HTTPS resolver (Cloudflare, fallback Google). The local part (before `@`) never leaves the process. No connection is made to recipients' mail servers.
- **Domains**: lookups use the official RDAP registries. Registrant and contact data is never returned.
- **Websites**: only the URL you give, `/robots.txt` and the sitemap are fetched, with an identifiable User-Agent. Private/internal addresses are refused (anti-SSRF).
- **Jobs**: data comes from public career-site endpoints published by the companies themselves (no login, no proxy, no anti-bot bypass), queried sequentially with a delay and respecting `429`/`Retry-After`.
- Results are informational, may be incomplete, and are not legal, deliverability or security advice.
- Report abuse or problems through an issue on this repository.








