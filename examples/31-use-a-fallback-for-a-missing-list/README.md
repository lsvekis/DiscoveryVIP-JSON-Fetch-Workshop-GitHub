# 31. Use a fallback for a missing list

Lesson: Handle real response problems

## Objective
Avoid parsing an HTTP error page as successful JSON.

## Your code task
Return [] when !response.ok.

## Why it matters
An error response can contain HTML rather than JSON. Check status before parsing the success shape. An empty fallback is a deliberate UI policy, not proof that the catalog was truly empty.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 31`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
[]
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Return an object with a separate unavailable flag.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
