# 39. Prepare a JSON POST body

Lesson: Requests, headers and cancellation

## Objective
Serialize an object when building a Request.

## Your code task
Use JSON.stringify(input.record) for the request body.

## Why it matters
This example constructs and reads a Request; it does not send it to example.com. The real POST exercise later sends to the included local demo API.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 39`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "method": "POST",
  "body": "{\"title\":\"Notebook\"}"
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add another field and inspect its serialized representation.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
