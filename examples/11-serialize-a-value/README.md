# 11. Serialize a value

Lesson: Create and copy JSON

## Objective
Produce JSON text from a JavaScript object.

## Your code task
Return JSON.stringify(input) instead of String(input).

## Why it matters
String(object) is usually a generic label. JSON.stringify represents its supported data as JSON text, suitable for a file or request body.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 11`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"{\"name\":\"Maya\",\"active\":true}"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Parse the returned text to verify the round trip.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
