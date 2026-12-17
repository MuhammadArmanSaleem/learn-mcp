// Deliberately bad design for comparison only. This file is not imported or deployed.
// A single vague action hides the difference between reading and deleting.
export const badTool = {
	name: "manage",
	description: "",
	inputSchema: { action: "any string", data: "anything" },
};
