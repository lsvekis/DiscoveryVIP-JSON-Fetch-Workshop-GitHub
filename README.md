# JSON & Fetch Workshop

50 distinct code-first exercises in 10 lessons. Learners select an exercise and code example, edit a short async function, inspect actual results, request included JSON files and use a stateless demonstration API.

## Start the complete experience
1. Extract this repository.
2. Use a current Node.js LTS release (minimum runtime compatibility: Node 20).
3. In the folder containing server.mjs, run `npm start` or `node server.mjs`.
4. Open http://localhost:8796/ . No dependency installation, account or provider key is needed.
5. In exercise 1 change `return input;` to `return JSON.parse(input).name;`.
6. Click Run my code, then Test my solution. Explain the concept and continue.

For the first HTTP request, choose lesson 5 / exercise 21. Return data.name, Run, then expand the actual GET request and response body in the inspector.

## The learning path
1. Read JSON with confidence — parsing, nested properties, punctuation keys, nullish defaults, arrays.
2. Transform a JSON collection — map, filter, numeric sorting, inventory totals, nested tags.
3. Create and copy JSON — serialization, field selection, formatting, replacers, JSON-compatible deep copies.
4. Validate before using data — arrays, property presence, malformed text, finite numbers, record checks.
5. Make your first fetch requests — body parsing, collection reads, HTTP failures, encoded paths, response headers.
6. Combine and filter fetched data — dependent/parallel requests, client search, price boundaries, local pagination.
7. Handle real response problems — missing lists, invalid JSON, wrong shapes, empty lists, application-error envelopes.
8. Requests, headers and cancellation — one-shot bodies, Accept, HEAD, preparing a POST, pre-aborted signals.
9. Use the demonstration API — server search, server pages, real POST echo, 422 validation, bounded retry.
10. Build resilient features — joins, partial success, delayed-request cancellation, labelled cache fallback, a complete catalog result.

Each exercise includes a distinct objective, starter, working function, sample input, exact expected result, explanation, three hints, authored test cases, a concept question and an independent extension. The library links every starter and worked example. All 50 source functions are also available under examples/.

## Run versus Test
Run executes the actual source on current input. Live fetch is relayed from an opaque sandbox worker to included same-origin files/API. The relay makes a real browser HTTP request, records method/status/headers/body/timing, and reconstructs a native Response in the worker for actual parsing and body-consumption behavior. Credentials are omitted, redirects blocked and routes/request sizes bounded.

Test runs the same source against explicitly controlled native Response fixtures. Alternate records, HTTP errors and delays are reproducible. These are labelled controlled test traces, not fabricated live server responses. Tests also check input preservation and request count/method/path, so a returned hard-coded answer without the required request is insufficient.

## Files
- index.html / assets/style.css / assets/app.mjs: lesson and exercise selection, example selection, editor, input/results, request inspector, progress and exports.
- assets/runner.mjs: persistent opaque host, fresh dedicated worker per execution, same-origin request relay and watchdog.
- assets/runtime.mjs: controlled fetch fixtures, result validation and assessment logic shared with Node verification.
- assets/demo-api.mjs: stateless demo API contract shared by local Node serving and controlled checks.
- content/: 50 authored exercises, 102 expected-output cases, module names and fixture manifests.
- samples/: actual primary and alternate JSON files, deliberately invalid JSON and a text MIME example. missing.json is deliberately absent.
- api/demo.php: hosted PHP implementation of the demo API; never writes files/data or sends messages.
- server.mjs: dependency-free local Node server with matching /api/demo.php routes.
- examples/: 50 folders, each containing starter.mjs, solution.mjs, input.json, cases.json and a specific README.
- lessons/: 50 full teaching pages.
- library.html / help.html / github.html: learning path, detailed quick start/control handbook, repository/deployment guide.
- tests/: automated content/API tests plus actual browser acceptance harness.

## Independently run one example
Keep the local server running, then in another terminal run:

`node scripts/run-example.mjs 21`

Use `--starter` to try the incomplete version. LAB_BASE_URL can point to your deployed workshop folder, ending with a slash. The script uses native fetch; it does not use the browser sandbox relay.

## Add a sample file
Copy an included JSON file, edit fictional values, and add its relative path to content/sample-manifest.json. Reload the workshop, then use that path in an exercise input.url. The relay only allows listed files. Controlled tests remain authored independent fixtures; edit the fixture/case definitions when deliberately extending a test contract.

## Tests
`npm test` runs 110 automated checks: all 50 references, all 50 intentionally incomplete starters, exercise/result contracts and eight API-contract checks.

For actual browser acceptance, open http://localhost:8796/tests/browser.html and click Run browser acceptance. It runs each exercise live, its reference against controlled cases and its starter against controlled cases: 150 scenarios. See TESTING.md for observed results and limits.

## Deploy to your existing website
Upload the folder as /json-fetch-workshop/ to a PHP-capable host. Retain .htaccess, api, samples and all relative paths. The separate FTP ZIP includes merged guides, learning paths and sitemap files. Do not replace the main site's index.php or guides.php.

A static host can run JSON-file requests and controlled tests but cannot execute the PHP API. The app shows a notice on API-dependent live exercises. Use PHP hosting or the included Node server for the complete live API experience. GitHub Pages is a static preview, not the full demonstration backend.

## Repository
Suggested name: json-fetch-workshop
Expected URL after you create and upload it: https://github.com/lsvekis/json-fetch-workshop
No repository was created or published by this build. GITHUB-SETUP.md and github.html provide exact steps.

## Rebuild generated downloads
`python3 scripts/build-examples.py` regenerates independent source examples from the authored curriculum.
`python3 scripts/build-download.py` regenerates the downloadable source archive. That inner source archive excludes its own downloads directory to avoid recursive self-archiving; rebuild it after extracting if you want its own download button. The outer GitHub-ready delivery ZIP includes the generated inner download.

## Scope
All input is fictional. Only demonstration routes are allowed by the in-page relay. No real account credentials, stored records, real orders, automated messages, production identity validation, cross-device synchronization or certification are provided. The API's retry endpoint is explicitly stateless training behavior driven by the attempt query; production retries need backoff and idempotency decisions. Errors, empty data, malformed JSON and application-level failures are intentionally different concepts. Small return values and twelve requests per run are enforced. The educational isolation is not a general hostile-code hosting service.
