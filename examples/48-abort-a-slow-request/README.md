# 48. Abort a slow request

Lesson: Build resilient data features

## Objective
Attach the signal that can cancel an actual delayed response.

## Your code task
Pass controller.signal to fetch.

## Why it matters
The demonstration API really delays its response. The timer aborts the request through its signal; finally clears the timer on every path. Timing in real networks varies, so tests use a controlled delay as well.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 48`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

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
Increase the deadline above 200 ms and compare the trace.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
