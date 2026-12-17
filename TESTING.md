# Verification record — 2026-12-17

## Automated Node verification
`npm test`: 110 passed, 0 failed.

- 50 reference functions pass all corresponding authored cases.
- 50 starters fail at least one case until repaired.
- Exercise count/uniqueness and unsupported output contracts are checked.
- Eight API-contract tests cover search, pagination, echo/content type, validation, retry, delay bounds, status/body behavior and unsupported methods.
- Reference assessments contain 102 authored expected-output cases. Checks compare actual returns, input preservation and request count/method/path contracts.

## Actual browser acceptance
/tests/browser.html: 150/150 scenarios passed with the final runner/runtime/content.

For each of all 50 exercises:
1. Run the reference against actual localhost HTTP files/API and compare the real returned value.
2. Run its reference against controlled Response cases and require every case to pass.
3. Run its incomplete starter against controlled cases and require an actual failure.

The Node demonstration server was restarted after its final update. Actual HTTP requests include JSON files, encoded filenames, HTTP 404, malformed bodies, GET/HEAD, dependent/parallel reads, POST echo, 422 validation, retry responses and delayed-request cancellation. Tests are explicitly distinguished from these live requests.

## Manual learner-flow observations
- A lesson selector shows five exercises per lesson; global search finds POST across lessons.
- First starter fails its actual checks. Typing JSON.parse(input).name changes the result to Maya and passes controlled cases.
- An explanation answer records the tested code version.
- Worked-example selection loads actual source; Run still executes it.
- Direct worked-example links open the correct source and produce an actual result.
- The fetch inspector shows a real 200 GET, response headers/body and measured timing.
- A real POST echo returns method POST and title Notebook with HTTP 200.
- A pasted lesson backup restores code/input. Imported code remains held for review after reload and runs only after an explicit action.
- An intentional imported-source error confirms that code was not silently executed during restoration. Repairing it produces the expected live result again.
- Help page loads.
- Desktop design visually inspected. A 390px viewport has no document-width overflow.
- Final clean first-exercise preview has zero completed lessons and no console errors.

## Independent native-fetch examples
While the final local server was running, the standalone CLI successfully ran examples 21 (Maya), 43 (actual POST echo) and 45 (Recovered on attempt 2). These use native Node fetch with relative URL resolution, independently of the browser relay.

## Metadata and packaging
Current public guides, learning paths and sitemap were read before integration. All 150 live guide records are retained unchanged; the new guide makes 151. Existing sitemap URLs and previous prepared entries are preserved. New lesson links, source files and archive integrity are validated locally.

## Limits
The PHP CLI is not installed locally, so api/demo.php was reviewed but not syntax-executed or served under PHP here. The matching stateless Node implementation was exercised through real HTTP, and the PHP deployment must be checked on the target host. GitHub Actions config is provided but has not run in an account. Native file-picker restoration and browser download events were not part of final manual verification; pasted-backup review/restoration was exercised. No live production deployment, real GitHub repository publication, broad browser matrix, comprehensive accessibility audit or hostile-code security audit was performed. GitHub Pages supports only the static/controlled subset; full live API exercises need PHP or the included Node server.
