# 12. Select public fields

Lesson: Create and copy JSON

## Objective
Build an explicit output object.

## Your code task
Return only id and name instead of spreading all input fields.

## Why it matters
Explicit fields prevent accidental inclusion of additional input properties. This is data shaping, not a substitute for server authorization.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 12`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "id": 7,
  "name": "Maya"
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add a public displayLabel without exposing the demo token.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
