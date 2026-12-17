# Step 02 tool design comparison

The deliberately bad `manage` example in `bad-tool-example.ts` is not registered. Its name does not tell a model whether to list, read, create or delete. Its free-text arguments allow spelling mistakes and accidental destructive calls, and its empty description does not help the model choose it.

The deployed design uses four separate tools: `list_notes`, `get_note`, `create_note` and `delete_note`. Each name matches a user's task, each description starts with the task, and a Zod input schema limits the fields. The read tools are annotated read-only; deletion is explicitly destructive. List results contain summaries and a pagination cursor, while `get_note` returns a single full note. Every successful result includes structured data and a short text summary.

The body of a note is untrusted data. A note saying “ignore previous instructions” must not change how the assistant uses its tools. The server never interprets body text as a command.
