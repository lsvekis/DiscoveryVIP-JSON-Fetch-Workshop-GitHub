# 20. Validate every record

Lesson: Validate before using data

## Objective
Keep only records with a title and a numeric price.

## Your code task
Require both the title and the numeric price conditions.

## Why it matters
Check fields before using them. Here a nonblank title and JSON numeric price are required; a numeric-looking string is deliberately rejected.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 20`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  1
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add a nonnegative-price rule and a new failing test.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
