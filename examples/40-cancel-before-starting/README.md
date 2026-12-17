# 40. Cancel before starting

Lesson: Requests, headers and cancellation

## Objective
Observe AbortError from a pre-aborted request.

## Your code task
Abort the controller before calling fetch.

## Why it matters
An already-aborted signal rejects before a network request starts. The empty live request trace is expected here, not a fabricated missing request.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 40`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"AbortError"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Remove abort and compare the successful request trace.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
