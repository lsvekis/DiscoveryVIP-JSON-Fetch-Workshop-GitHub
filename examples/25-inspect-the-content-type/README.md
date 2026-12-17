# 25. Inspect the content type

Lesson: Make your first fetch requests

## Objective
Read a real response header before interpreting the body.

## Your code task
Look for application/json, not text/html.

## Why it matters
Headers describe the response. A .json extension is not a guarantee of a correct content type; the included server configurations supply JSON MIME types.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 25`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
true
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try samples/plain.txt and compare its header.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
