# 26. Follow a dependent request

Lesson: Combine and filter fetched data

## Objective
Use the first response to choose the next URL.

## Your code task
Fetch index.featured instead of input.url a second time.

## Why it matters
The second URL is data returned by the first request, so it must wait for that data. In a real app, validate any server-provided URL before following it. The lab limits requests to its own demo routes.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 26`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Maya"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Compare the two actual request URLs.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
