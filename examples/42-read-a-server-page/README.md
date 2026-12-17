# 42. Read a server page

Lesson: Use the demonstration API

## Objective
Use the requested page and the returned nextPage field.

## Your code task
Send input.page rather than always page 1.

## Why it matters
Only the requested items are returned by the demo API. nextPage is explicitly null at the end, not a guess based on the current page number.

## Run a real example
From the repository root, start `node server.mjs` in one terminal. In a second terminal run `node scripts/run-example.mjs 42`. The source uses real native fetch against the local server. To try the starter instead, add `--starter`.

Expected main result:
```json
{
  "titles": [
    "Pencil",
    "Bag"
  ],
  "nextPage": null
}
```

## Files
- starter.mjs: intentionally incomplete source.
- solution.mjs: complete small working example.
- input.json: the actual argument, including a JSON string where the exercise expects raw text.
- cases.json: authored expected outputs and request contracts. The alternate response set is controlled test data; it is not a claim about the live server.

## Independent challenge
Try the first page and inspect total and nextPage.

Add a failing-then-passing test for your extension. The base cases do not automatically assess every extension. No endpoint saves data or sends messages.
