# 46. Join two fetched datasets

Lesson: Build resilient data features

## Objective
Match an order’s productId to the product id.

## Your code task
Find the product using order.productId, not order.id.

## Why it matters
The IDs belong to different domains: order IDs identify orders and product IDs identify products. Optional chaining plus ?? makes a missing match an explicit Unknown result.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 46`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  {
    "order": 101,
    "title": "Notebook"
  },
  {
    "order": 102,
    "title": "Pencil"
  }
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add an order referencing an absent product.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
