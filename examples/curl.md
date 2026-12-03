# curl (raw JSON-RPC over Streamable HTTP)

```bash
URL=https://<endpoint>/mcp
H='-H Content-Type:application/json -H Accept:application/json,text/event-stream'

# 1. initialize (note the mcp-session-id response header if the server returns one)
curl -si $H -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}' $URL

# 2. call a tool (add -H "mcp-session-id: <id>" if one was returned)
curl -s $H -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"check_domain","arguments":{"domain":"example.com"}}}' $URL
```









