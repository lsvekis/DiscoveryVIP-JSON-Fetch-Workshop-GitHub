# 08. Sort numbers numerically

Lesson: Transform a JSON collection

## Objective
Sort prices with a comparator and preserve input order.

## Your code task
Use a.price - b.price instead of b.price - a.price.

## Why it matters
A numeric comparator returns a negative value when a should come first. Copy the array before sort because sort mutates the array it receives.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 8`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "Pencil",
  "Notebook",
  "Bottle",
  "Bag"
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Sort descending, then add a tie-breaker for equal prices.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
