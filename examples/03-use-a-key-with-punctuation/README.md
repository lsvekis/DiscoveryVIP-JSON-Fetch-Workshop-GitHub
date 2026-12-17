# 03. Use a key with punctuation

Lesson: Read JSON with confidence

## Objective
Read a property whose name is not a dot identifier.

## Your code task
Use the display-name key instead of name.

## Why it matters
Bracket notation accepts a string key, including hyphens and spaces. input.display-name would be interpreted as subtraction.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 3`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Maya C"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add a field named favorite color and read it.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
