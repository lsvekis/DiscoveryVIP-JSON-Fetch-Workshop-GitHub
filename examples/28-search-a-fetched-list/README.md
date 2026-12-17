# 28. Search a fetched list

Lesson: Combine and filter fetched data

## Objective
Filter the downloaded data with a normalized search term.

## Your code task
Normalize the title before comparing with the lowercase query.

## Why it matters
This static JSON file always returns its full array. Filtering here happens in your JavaScript, not on the server. Normalize both sides of the comparison.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 28`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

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
Clear the query and explain why all products match.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
