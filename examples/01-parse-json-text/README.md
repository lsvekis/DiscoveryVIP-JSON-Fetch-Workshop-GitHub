# 01. Parse JSON text

Lesson: Read JSON with confidence

## Objective
Turn JSON text into a JavaScript value.

## Your code task
Return JSON.parse(input).name instead of returning the raw input text.

## Why it matters
JSON is a text format. JSON.parse reads valid JSON text and returns the represented JavaScript value. A string containing braces is not already an object.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 1`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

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
Try a number or boolean inside valid JSON and inspect the resulting type.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
