# 37. Build an Accept header

Lesson: Requests, headers and cancellation

## Objective
Configure the format you prefer to receive.

## Your code task
Use application/json for Accept.

## Why it matters
Accept describes what the client prefers to receive. Content-Type describes a sent or returned body. A static server may ignore Accept; it does not dynamically convert the file.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 37`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"application/json / 200"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Inspect Accept in the actual request trace.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
