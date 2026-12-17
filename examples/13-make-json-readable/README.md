# 13. Make JSON readable

Lesson: Create and copy JSON

## Objective
Format JSON with a two-space indentation.

## Your code task
Add null, 2 as JSON.stringify arguments.

## Why it matters
The third argument supplies indentation. Whitespace changes readability, not the represented values. The null second argument means no replacer is used.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 13`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"{\n  \"theme\": \"light\",\n  \"size\": 2\n}"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try four-space indentation.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
