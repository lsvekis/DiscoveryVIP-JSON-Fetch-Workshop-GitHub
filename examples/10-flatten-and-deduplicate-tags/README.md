# 10. Flatten and deduplicate tags

Lesson: Transform a JSON collection

## Objective
Combine nested arrays and remove repeated values.

## Your code task
Use flatMap rather than map.

## Why it matters
flatMap produces one flat tag list. Set removes repeated primitive strings while preserving first appearance order. A Set of arrays would compare array identities instead.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 10`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "paper",
  "study",
  "reuse",
  "draw",
  "carry"
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Return the unique tags in alphabetical order.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
