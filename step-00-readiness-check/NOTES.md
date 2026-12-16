# Step 00 readiness notes (draft)

Workspace: ChatGPT cloud workspace, working from my fork `MuhammadArmanSaleem/learn-mcp`.

## Tool versions checked in this workspace

| Tool | Version |
| --- | --- |
| Node.js | 24.24.0 |
| npm | 11.21.3 |
| Git | 2.56.1 |
| Cloudflare CLI (`cf`) | 1.1.0 (`npx --yes cf --version`) |

## Seven checks

| Check | Passed? | What I read / demonstrated |
| --- | --- | --- |
| 1. Git and GitHub | Partial | Explained commit vs push and branch vs tag. Still need to review this diff, commit it, tag `step-00-done`, push, and verify the commit and tag in my fork. |
| 2. Terminal | Partial | Tool versions ran in the workspace. Explained that a variable set in one shell does not automatically appear in a separately started shell. Still need to run the environment-variable exercise myself. |
| 3. Reading TypeScript | Yes (reading exercise) | Explained why a fractional quantity fails a whole-number schema before `fetch`, why `await` waits for the response, and what the function returns for a 404. |
| 4. HTTP, JSON and APIs | Partial | Identified 200 and 404 and explained the bearer-token header. The agent fetched the GitHub API response (200, `application/json; charset=utf-8`, `default_branch: main`); I still need to inspect and explain those fields myself to finish the practical check. |
| 5. SQL basics | Yes (prediction exercise) | Predicted Karachi Foods' total of 500 after filtering out Lahore Traders' 50 order; identified `orders.customer_id` as a foreign key and `customers.id` as a primary key. |
| 6. Keeping secrets safe | Yes (reasoning exercise) | Identified ignored `.dev.vars` for local secrets, a deployed Cloudflare secret for production, and rotation and revocation as the first response to a leaked key. The ignore rule is present in `.gitignore`. |
| 7. Working with an AI coding agent | Partial | Identified credentials, target environment, flags, correctness, edge cases, and irreversible actions as review points. Still need to verify the agent's actual access and complete the hands-on permission and review exercise. This workspace is ChatGPT rather than a Claude project; record that distinction truthfully. |

## Reflection

- What I learned: I confirmed that I already had an idea of the concepts in these checks, and clarified a few details while answering.
- What was hard and how I got past it: Breaking down and understanding the questions took some effort. I answered them one part at a time and checked the explanations.
- What I will learn next on my own: How to build the MCP server and how to break down questions so I understand what they are asking.
