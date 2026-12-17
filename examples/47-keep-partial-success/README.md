# 47. Keep partial success

Lesson: Build resilient data features

## Objective
Use allSettled to retain successful independent results.

## Your code task
Select fulfilled results rather than rejected ones.

## Why it matters
allSettled waits for every operation and describes each outcome. Selecting fulfilled results retains useful data while preserving the opportunity to display separate errors.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 47`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[
  "Maya"
]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Return both successful names and a failed-request count.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
