# Step 01 - Hello World MCP Server

Live MCP URL: https://learn-mcp-step-01.noorthedev.workers.dev/mcp

## What I built
I built a remote, stateless MCP server using TypeScript and Cloudflare Workers.

It provides two tools:
- greet: Greets a person by name.
- get_time: Returns the current time, optionally for an IANA timezone.

## How to run locally
Run npm install, then npm run dev.

Local MCP endpoint: http://localhost:5173/mcp

## Tests
- npm test: passed.
- npm run typecheck: passed.
- Both tools tested locally and on the deployed server.

## Reflection

What I learned:
I learned how to build and deploy an MCP server using Cloudflare Workers.

What was difficult and how I solved it:
I faced server and connection errors. I checked the configuration, fixed the setup, and tested again.

What I want to learn next:
I want to learn how to connect MCP servers with AI assistants and build useful MCP Apps.
