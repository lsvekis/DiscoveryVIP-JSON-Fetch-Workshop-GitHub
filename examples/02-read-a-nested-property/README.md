# 02. Read a nested property

Lesson: Read JSON with confidence

## Objective
Follow the object shape to a nested value.

## Your code task
Read address.city instead of address.

## Why it matters
The address property contains another object. A second dot selects city inside it. Read the input shape before guessing a property path.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 2`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Toronto"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try a different city in the input.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
