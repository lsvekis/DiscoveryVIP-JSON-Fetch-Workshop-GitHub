# 49. Label a cached fallback

Lesson: Build resilient data features

## Objective
Return cached data with an explicit source label.

## Your code task
Use input.cached when the server response is not ok.

## Why it matters
A cached fallback can keep a view useful, but it must not pretend the network succeeded. Here the cache is explicit input data, not a complete cache invalidation system.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 49`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "source": "cache",
  "items": [
    "Notebook",
    "Pencil"
  ]
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Add an age field and decide when the cached data is too old.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
