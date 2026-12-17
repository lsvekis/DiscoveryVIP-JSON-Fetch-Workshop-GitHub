# 06. Choose just the titles

Lesson: Transform a JSON collection

## Objective
Create a useful list from product records.

## Your code task
Return product.title rather than the whole product.

## Why it matters
map makes one result for every item. Selecting a field produces a small list suitable for labels or menus without changing the source records.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 6`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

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
Return an array of objects with title and price.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
