# 18. Handle malformed JSON

Lesson: Validate before using data

## Objective
Catch a parser error and return useful feedback.

## Your code task
Return "Invalid JSON" from the catch block.

## Why it matters
JSON requires valid quoted keys and forbids trailing commas. Catch the parse failure; do not silently claim that a malformed document was read.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 18`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Invalid JSON"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try valid JSON null and compare it with invalid JSON.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
