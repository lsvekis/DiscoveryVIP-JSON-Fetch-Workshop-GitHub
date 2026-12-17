# 22. Fetch a collection of titles

Lesson: Make your first fetch requests

## Objective
Process a fetched array after parsing it.

## Your code task
Map to p.title rather than p.id.

## Why it matters
The same array methods work after JSON parsing. The response body and the array are different objects with different methods.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 22`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "Notebook",
  "Bottle",
  "Pencil",
  "Bag"
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Filter in-stock titles before returning them.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
