# 38. Request headers without a body

Lesson: Requests, headers and cancellation

## Objective
Use HEAD to inspect a resource without reading its content.

## Your code task
Change method GET to HEAD.

## Why it matters
A HEAD response has headers but no response body. Calling json on its empty body would fail. This is an actual HEAD request, visible in the inspector.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 38`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "status": 200,
  "body": ""
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Compare its trace with the normal GET exercise.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
