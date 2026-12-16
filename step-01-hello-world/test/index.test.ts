import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

async function callTool(name: string, args: Record<string, unknown>, id: number) {
	return exports.default.fetch(
		new Request("https://example.com/mcp", {
			method: "POST",
			headers: {
				"content-type": "application/json",
				accept: "application/json, text/event-stream",
				"mcp-protocol-version": "2026-07-28",
				"mcp-method": "tools/call",
				"mcp-name": name,
			},
			body: JSON.stringify({
				jsonrpc: "2.0",
				id,
				method: "tools/call",
				params: {
					name,
					arguments: args,
					_meta: {
						"io.modelcontextprotocol/protocolVersion": "2026-07-28",
						"io.modelcontextprotocol/clientInfo": { name: "step-01-test", version: "1.0.0" },
						"io.modelcontextprotocol/clientCapabilities": {},
					},
				},
			}),
		}),
	);
}

it("keeps concurrent greetings separate", async () => {
	const names = Array.from({ length: 20 }, (_, index) => `Person-${index}`);
	const responses = await Promise.all(
		names.map(async (name, index) => {
			const response = await callTool("greet", { name }, index);
			return { name, status: response.status, body: await response.text() };
		}),
	);

	for (const { name, status, body } of responses) {
		expect(status, body).toBe(200);
		expect(body).toContain(`Hello, ${name}!`);
	}
}, 30_000);

it("returns a time and reports an invalid time zone", async () => {
	const valid = await callTool("get_time", { timezone: "Asia/Karachi" }, 21);
	expect(valid.status).toBe(200);
	expect(await valid.text()).toContain("GMT+5");

	const invalid = await callTool("get_time", { timezone: "Invalid/Zone" }, 22);
	expect(invalid.status).toBe(200);
	const result = await invalid.text();
	expect(result).toContain("Invalid IANA time zone");
	expect(result).toContain('"isError":true');
}, 30_000);
