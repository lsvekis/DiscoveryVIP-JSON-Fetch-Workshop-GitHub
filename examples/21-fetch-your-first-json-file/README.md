# 21. Fetch your first JSON file

Lesson: Make your first fetch requests

## Objective
Await the request and then the JSON body.

## Your code task
Read data.name instead of returning the Response object.

## Why it matters
fetch resolves to a Response, not directly to parsed JSON. response.json reads and parses the body asynchronously. The request inspector shows the actual HTTP request.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 21`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"Maya"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Change the URL to the alternate profile file.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
