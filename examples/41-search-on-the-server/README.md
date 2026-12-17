# 41. Search on the server

Lesson: Use the demonstration API

## Objective
Encode query parameters and let the API filter records.

## Your code task
Set q to input.query rather than an empty value.

## Why it matters
The included demo API reads q and returns only matching records. This is different from adding a query to a static file, which normally returns the same whole file.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 41`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "Notebook"
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Search for travel text and compare the returned array.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
