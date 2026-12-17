# 19. Distinguish numbers from numeric text

Lesson: Validate before using data

## Objective
Validate finite numeric JSON values.

## Your code task
Use typeof plus Number.isFinite, not coercion.

## Why it matters
Coercion can make strings and null look numeric. If the contract requires a JSON number, test the original type before deciding how to accept it.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 19`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
false
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try null, zero and a negative number.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
