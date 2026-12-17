import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
	worker: {
		name: "learn-mcp-step-02",
		compatibilityDate: "2026-12-16",
		entrypoint,
		env: {
			NOTES: bindings.kv({ id: "c4bc2fde071640f8a4294c1abf995e59" }),
		},
	},
});
