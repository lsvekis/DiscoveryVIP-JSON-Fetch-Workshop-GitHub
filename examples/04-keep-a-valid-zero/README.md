# 04. Keep a valid zero

Lesson: Read JSON with confidence

## Objective
Use a default without replacing zero.

## Your code task
Replace || with ??.

## Why it matters
Nullish coalescing uses the default only for null or undefined. || also treats zero, false and empty strings as absent, which can destroy valid data.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 4`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
0
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try null, 0 and 4 and predict the result.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
