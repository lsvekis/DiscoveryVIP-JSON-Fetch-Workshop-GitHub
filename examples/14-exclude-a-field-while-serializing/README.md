# 14. Exclude a field while serializing

Lesson: Create and copy JSON

## Objective
Use a replacer to omit a named property.

## Your code task
Return undefined for key token instead of returning value.

## Why it matters
For object properties, a replacer result of undefined omits that property. Array elements behave differently and can become null; do not assume omission works the same for every structure.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 14`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
"{\"name\":\"Maya\"}"
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try a nested object containing a token key.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
