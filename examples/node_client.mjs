// npm i @modelcontextprotocol/sdk ; KINMADE_MCP_URL=<endpoint> node node_client.mjs
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const url = new URL(process.env.KINMADE_MCP_URL ?? "https://<endpoint>/mcp");
const client = new Client({ name: "example", version: "1.0.0" });
await client.connect(new StreamableHTTPClientTransport(url));
console.log((await client.listTools()).tools.map((t) => t.name));
const res = await client.callTool({ name: "check_domain", arguments: { domain: "example.com" } });
console.log(JSON.stringify(res.structuredContent ?? res.content, null, 2));
await client.close();










