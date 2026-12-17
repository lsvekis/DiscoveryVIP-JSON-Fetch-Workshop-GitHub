# 30. Page a downloaded array

Lesson: Combine and filter fetched data

## Objective
Calculate a zero-based slice from a one-based page number.

## Your code task
Subtract one from input.page before multiplying by size.

## Why it matters
The JSON file still sends all records. slice selects a page locally. This differs from server pagination, where only the requested page is transferred.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 30`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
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
Request page 1, then a page beyond the list.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
