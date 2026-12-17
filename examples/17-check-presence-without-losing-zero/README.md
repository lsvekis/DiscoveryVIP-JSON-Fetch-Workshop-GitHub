# 17. Check presence without losing zero

Lesson: Validate before using data

## Objective
Require a property, not a truthy value.

## Your code task
Use Object.hasOwn(input, "score") instead of Boolean(input.score).

## Why it matters
A score of zero is present even though it is falsy. Presence, nullability, type and range are separate validation decisions.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 17`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
true
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Also check that a present score is a finite number.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
