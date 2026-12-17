# 07. Keep available products

Lesson: Transform a JSON collection

## Objective
Filter records using a numeric condition.

## Your code task
Keep stock > 0 rather than stock === 0.

## Why it matters
filter keeps records for which the callback is true. Checking a numeric stock field is different from simply checking that the field exists.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 7`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "Notebook",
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
Use a minimum of five items in stock.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
