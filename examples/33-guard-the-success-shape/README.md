# 33. Guard the success shape

Lesson: Handle real response problems

## Objective
Check Array.isArray after parsing a response.

## Your code task
Return [] if the parsed value is not an array.

## Why it matters
A valid JSON object is not necessarily the array your interface expects. Validate the success shape before calling array methods.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 33`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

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
Add a check for a title on each item.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
