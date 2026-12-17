# 35. Read an application error

Lesson: Handle real response problems

## Objective
Recognize an error envelope inside HTTP 200 JSON.

## Your code task
Read data.error.message rather than data.message.

## Why it matters
Some APIs carry error details in JSON even when HTTP status is successful. Follow the documented envelope instead of assuming ok means the operation succeeded.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 35`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Catalog paused"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Design a uniform result object for both cases.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
