Live MCP URL: _pending deployment at https://learn-mcp-step-02.<account>.workers.dev/mcp_

## Build and test

Step 02 uses its own Cloudflare Worker `learn-mcp-step-02` and a dedicated Workers KV namespace bound as `NOTES`. `npm run typecheck`, `npm test -- --run` and `npm run build` passed in the ChatGPT cloud workspace on 16 December 2026. The tests create, list, read and delete a demo note across independent calls and check invalid input.

Before deploying, create the KV namespace `learn-mcp-step-02-notes` using `npx cf kv namespaces create --title learn-mcp-step-02-notes` in an authenticated environment, or create it in Cloudflare's dashboard. Put its returned ID in `cloudflare.config.ts` as `bindings.kv({ id: "..." })`. The temporary `bindings.kv()` setting allows local tests, but explicit ID pins production to the same namespace across deployments. Configure a separate GitHub build for this step with root directory `step-02-tool-design`, build command `npx cf build`, and deploy command `npx cf deploy --prebuilt`.

This step has no sign-in. Anyone with the URL may call the write tools. Use invented test notes only, never private customer records. Workers KV can take time to make a write visible in another region.

## Tool-selection prompts to try in Claude and ChatGPT

1. “Show me the notes for Karachi Foods.”
2. “What did we write in the note about Friday's price list?”
3. “Record that I called Lahore Traders today and will send a catalog tomorrow.”
4. “Find the note about the catalog and delete that one.” (Check the selected note and confirmation.)
5. “Show the next page of account notes.”

Observe which tool the client selects and whether it asks for missing details. Do not assume a model picked the right tool merely because it produced plausible text. Record real screenshots as `claude.png` and `chatgpt.png` after testing.

## Reflection

- What I learned: _learner to write in their own words_
- What was hard and how I got past it: _learner to write in their own words_
- What I will learn next on my own: _learner to write in their own words_
