# 16. Check for an array

Lesson: Validate before using data

## Objective
Return a safe empty list for an unexpected shape.

## Your code task
Use Array.isArray(input) instead of typeof input === "object".

## Why it matters
Arrays and plain objects both have typeof object. Array.isArray asks the specific question before code tries an array method.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 16`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try null and an empty array.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
