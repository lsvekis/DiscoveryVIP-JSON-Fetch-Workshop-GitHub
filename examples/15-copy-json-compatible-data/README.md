# 15. Copy JSON-compatible data

Lesson: Create and copy JSON

## Objective
Change a nested value without mutating the input.

## Your code task
Deep-copy the JSON-compatible input before editing it.

## Why it matters
A shallow spread retains nested references. A JSON round trip copies this JSON-compatible example, but it is not a general clone for Dates, undefined, BigInt or cycles.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 15`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "name": "Maya",
  "preferences": {
    "theme": "dark"
  }
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Compare this exercise with structuredClone on a Date.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
