# 45. Retry only a transient status

Lesson: Use the demonstration API

## Objective
Retry bounded 503 responses, without retrying every error.

## Your code task
Allow attempts 0, 1 and 2 rather than stopping at 1.

## Why it matters
This stateless training endpoint deliberately returns 503 for attempt values 0 and 1, then succeeds for 2. A real retry policy should add delay/backoff and account for idempotency; never blindly retry consequential POSTs.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 45`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Recovered on attempt 2"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add a delay between attempts and explain why a maximum matters.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
