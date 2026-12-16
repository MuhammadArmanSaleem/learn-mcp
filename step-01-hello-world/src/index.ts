import { McpServer } from "@modelcontextprotocol/server";
import { createMcpHandler } from "agents/mcp/server";
import { z } from "zod";

function createServer(): McpServer {
	const server = new McpServer({ name: "stockroom-hello", version: "1.0.0" });

	server.registerTool(
		"greet",
		{
			description: "Greet someone by name to check the Stockroom connection.",
			inputSchema: z.object({ name: z.string().trim().min(1) }),
		},
		async ({ name }) => ({ content: [{ type: "text", text: `Hello, ${name}!` }] }),
	);

	server.registerTool(
		"get_time",
		{
			description: "Return the current time in an optional IANA time zone (UTC by default).",
			inputSchema: z.object({ timezone: z.string().optional() }),
		},
		async ({ timezone }) => {
			try {
				const time = new Intl.DateTimeFormat("en-GB", {
					dateStyle: "full",
					timeStyle: "long",
					timeZone: timezone ?? "UTC",
				}).format(new Date());
				return { content: [{ type: "text", text: time }] };
			} catch (error) {
				if (error instanceof RangeError) {
					return { isError: true, content: [{ type: "text", text: "Invalid IANA time zone." }] };
				}
				throw error;
			}
		},
	);

	return server;
}

const handler = createMcpHandler(createServer);

export default {
	fetch(request, env, ctx) {
		if (new URL(request.url).pathname !== "/mcp") {
			return new Response("Not found", { status: 404 });
		}
		return handler(request, env, ctx);
	},
} satisfies ExportedHandler;
