# 23. Check an HTTP failure

Lesson: Make your first fetch requests

## Objective
Handle a missing file using response.ok.

## Your code task
Throw on !response.ok instead of response.ok.

## Why it matters
fetch does not reject just because an HTTP response is 404. Inspect ok or status before treating its body as a successful API response.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 23`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"HTTP 404"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try a valid profile URL and predict the result.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
