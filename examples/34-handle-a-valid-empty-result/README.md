# 34. Handle a valid empty result

Lesson: Handle real response problems

## Objective
Give an empty array a useful explicit message.

## Your code task
Use data.length === 0 for the empty state.

## Why it matters
A successful request can legitimately return no items. Give that state a clear label while preserving the distinction from an unavailable service.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 34`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Nothing found"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Return a different message for an HTTP error.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
