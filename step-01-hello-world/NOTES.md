# Step 01 working notes

Live MCP URL: _pending Cloudflare deployment_

## What I built

The Worker exposes a stateless MCP endpoint at `/mcp` with two tools: `greet` requires a nonempty name, and `get_time` returns the current time in UTC or a supplied IANA time zone. An invalid time zone returns a tool error. The handler is created at module scope; a fresh `McpServer` is created for every request, so one user's call cannot share server instance state with another's.

## Run and test

From this folder, install with `npm ci`, check types with `npm run typecheck`, run the tests with `npm test -- --run`, and build with `npm run build`. Use `npm run dev` to start the Cloudflare local Worker, then inspect `http://localhost:5173/mcp` with the MCP Inspector (use the actual port printed by `cf dev`).

The tests send 20 concurrent `greet` tool calls with distinct names and exercise `get_time` with a valid and invalid time zone. Type check, build, and both tests passed locally on 16 December 2026. Client connection tests remain pending.

## Deployment and client evidence

Sign in to a hackathon Cloudflare account and run `npm run deploy` only after reviewing the target account and Worker name. Record the deployed `https://<subdomain>.workers.dev/mcp` URL above. Then connect it to Claude and ChatGPT, call both tools, and save real screenshots as `claude.png` and `chatgpt.png`. No screenshot or live URL has been claimed yet.

## Reflection

- What I learned: _write in my own words after I review and run this step_
- What was hard and how I got past it: _write in my own words_
- What I will learn next on my own: _write in my own words_
