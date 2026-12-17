# 24. Encode a path segment

Lesson: Make your first fetch requests

## Objective
Request a filename containing a space.

## Your code task
Use encodeURIComponent(input.name) rather than a fixed wrong filename.

## Why it matters
Encode a dynamic path segment rather than concatenating uncontrolled text into a URL. The actual included filename contains a space; the browser requests its encoded form.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 24`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Encoded path works"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Inspect the %20 in the request URL.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
