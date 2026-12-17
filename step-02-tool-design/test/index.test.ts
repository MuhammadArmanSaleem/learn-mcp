import { exports } from "cloudflare:workers";
import { expect, it } from "vite-plus/test";

let requestId = 0;
async function call(name: string, args: Record<string, unknown>) {
	const response = await exports.default.fetch(new Request("https://example.com/mcp", {
		method: "POST",
		headers: {
			"content-type": "application/json",
			accept: "application/json, text/event-stream",
			"mcp-protocol-version": "2026-07-28",
			"mcp-method": "tools/call",
			"mcp-name": name,
		},
		body: JSON.stringify({
			jsonrpc: "2.0", id: ++requestId, method: "tools/call",
			params: { name, arguments: args, _meta: {
				"io.modelcontextprotocol/protocolVersion": "2026-07-28",
				"io.modelcontextprotocol/clientInfo": { name: "step-02-test", version: "1.0.0" },
				"io.modelcontextprotocol/clientCapabilities": {},
			} },
		}),
	}));
	expect(response.status).toBe(200);
	const body = await response.text();
	return JSON.parse(body) as { result: {
		isError?: boolean;
		structuredContent?: { note?: { id: string; title: string }; notes?: { id: string }[]; deletedId?: string };
		content: { text: string }[];
	} };
}

it("persists a demo note across independent calls, then deletes it", async () => {
	const created = await call("create_note", {
		account: "Karachi Foods", title: "Price list", body: "Send a price list on Friday", category: "follow_up",
	});
	const id = created.result.structuredContent?.note?.id;
	expect(id).toMatch(/^[0-9a-f-]{36}$/);

	const listed = await call("list_notes", { account: "Karachi Foods" });
	expect(listed.result.structuredContent?.notes?.some((item) => item.id === id)).toBe(true);
	const read = await call("get_note", { id });
	expect(read.result.structuredContent?.note?.title).toBe("Price list");

	const deleted = await call("delete_note", { id });
	expect(deleted.result.structuredContent?.deletedId).toBe(id);
	const missing = await call("get_note", { id });
	expect(missing.result.isError).toBe(true);
	expect(missing.result.content[0]?.text).toContain("list_notes");
}, 30_000);

it("rejects invalid input without creating a note", async () => {
	const invalid = await call("create_note", {
		account: "Karachi Foods", title: "", body: "A note", category: "other",
	});
	expect(invalid.result.isError).toBe(true);
	const invalidId = await call("get_note", { id: "not-a-uuid" });
	expect(invalidId.result.isError).toBe(true);
}, 30_000);
