# 05. Recognize a JSON array

Lesson: Read JSON with confidence

## Objective
Count array items rather than object properties.

## Your code task
Read input.length instead of input.count.

## Why it matters
A JSON array becomes a JavaScript array. Its length counts items; a made-up count property does not exist unless the API actually supplied one.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 5`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
4
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try an empty array.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
