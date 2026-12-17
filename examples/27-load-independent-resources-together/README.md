# 27. Load independent resources together

Lesson: Combine and filter fetched data

## Objective
Use Promise.all when both inputs can load independently.

## Your code task
Read the currency property from settings rather than theme.

## Why it matters
Both requests can start before either finishes. Promise.all preserves input order in the returned results; a rejection rejects the combined operation.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 27`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Maya / CAD"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add an explicit ok check to each request.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
