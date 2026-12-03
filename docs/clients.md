# Client configuration

Replace `https://<endpoint>/mcp` by the endpoint announced in the README once the server is live.

## Remote (Streamable HTTP)

### Cursor (`~/.cursor/mcp.json` or project `.cursor/mcp.json`)
```json
{ "mcpServers": { "kinmade-checks": { "url": "https://<endpoint>/mcp" } } }
```

### Claude Desktop / clients that only speak stdio
Use the `mcp-remote` bridge:
```json
{ "mcpServers": { "kinmade-checks": { "command": "npx", "args": ["-y", "mcp-remote", "https://<endpoint>/mcp"] } } }
```

### Claude Code
```bash
claude mcp add --transport http kinmade-checks https://<endpoint>/mcp
```

## Hosted on a marketplace
If the server is installed from a marketplace (for example MCPize), follow the marketplace's own connection instructions: it may provide its own URL and, if the platform requires it, its own API key.

## Example prompts
- "Is `exampel.com` a typo of a real mail domain? Check `jane@exampel.com`."
- "Are `acme-labs.io` and `acmelabs.io` registered? When does the first expire?"
- "Give me a quick health check of https://example.org (TLS, headers, SEO basics)."
- "List open remote jobs mentioning *python* at Greenhouse board `datadog` in FR or DE."























