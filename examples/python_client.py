"""Call Kinmade Checks with the FastMCP client (pip install fastmcp). Set KINMADE_MCP_URL to the endpoint."""
import asyncio, os
from fastmcp import Client

URL = os.environ.get("KINMADE_MCP_URL", "https://<endpoint>/mcp")

async def main() -> None:
    async with Client(URL) as c:
        print([t.name for t in await c.list_tools()])
        print((await c.call_tool("check_email", {"email": "jane.doe@gmail.com"})).data)
        print((await c.call_tool("check_domain", {"domain": "example.com"})).data)

asyncio.run(main())










