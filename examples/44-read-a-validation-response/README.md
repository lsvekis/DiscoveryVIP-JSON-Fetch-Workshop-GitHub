# 44. Read a validation response

Lesson: Use the demonstration API

## Objective
Use a 422 response body to explain invalid input.

## Your code task
Read the error field when the response is not ok.

## Why it matters
An HTTP error can still carry useful valid JSON. Check status, then read the documented error body rather than discarding it or claiming success.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 44`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"quantity must be an integer from 1 to 20"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try quantity 2 and compare status and result.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
