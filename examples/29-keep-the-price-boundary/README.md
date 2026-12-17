# 29. Keep the price boundary

Lesson: Combine and filter fetched data

## Objective
Filter downloaded records with an inclusive comparison.

## Your code task
Use >= input.minimum rather than > input.minimum.

## Why it matters
An inclusive minimum keeps a value equal to the threshold. Tests include boundary values because the ordinary middle of the range can hide a comparison bug.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 29`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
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
Try a minimum above the highest price.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
