# 09. Calculate inventory value

Lesson: Transform a JSON collection

## Objective
Combine fields before accumulating a total.

## Your code task
Multiply price by stock instead of only adding price.

## Why it matters
Each product contributes price × available stock. reduce carries the running sum and starts at zero. This is an arithmetic exercise, not a financial accounting system.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 9`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
260
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Predict the result if the notebook stock changes to one.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
