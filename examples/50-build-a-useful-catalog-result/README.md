# 50. Build a useful catalog result

Lesson: Build resilient data features

## Objective
Fetch, validate, filter, sort and summarize products.

## Your code task
Sort ascending by price instead of descending.

## Why it matters
This composes the smaller ideas into a useful result: check HTTP status, parse, validate, select available products within a budget, sort and shape the output. It is not a checkout or inventory backend.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 50`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "count": 2,
  "items": [
    {
      "title": "Pencil",
      "price": 3
    },
    {
      "title": "Notebook",
      "price": 9
    }
  ]
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add a category filter and a test where no products match.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
