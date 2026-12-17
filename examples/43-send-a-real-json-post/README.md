# 43. Send a real JSON POST

Lesson: Use the demonstration API

## Objective
Post a serialized body to a stateless echo endpoint.

## Your code task
Use application/json as Content-Type.

## Why it matters
The endpoint validates Content-Type, parses the body and echoes it back. It never creates an order or saves a record. The live trace shows the actual outgoing request and server response.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 43`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "method": "POST",
  "title": "Notebook"
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Inspect which response changes if Content-Type is wrong.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
