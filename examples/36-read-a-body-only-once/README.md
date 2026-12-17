# 36. Read a body only once

Lesson: Requests, headers and cancellation

## Objective
Use Response.clone when two consumers need the same body.

## Your code task
Clone the response before consuming it as text.

## Why it matters
Reading the same response body twice rejects. clone creates a second response body stream before either consumer uses it. Cloning large bodies has memory costs.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 36`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "hasText": true,
  "name": "Maya"
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Use bodyUsed to observe the original response.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
