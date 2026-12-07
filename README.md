# SauceDemo — Playwright Automation Testing

Browser-based functional and regression testing using JavaScript and Playwright Test.

## Results
7 December 2026: 20 scenarios, 60 executions, 60 passed, zero failed/flaky/skipped (1.3 minutes). Chromium, Firefox and WebKit. Login 18, cart 12, products 15, checkout 15.

## Run locally
Install Node.js, then from this folder:

```bash
npm ci
npx playwright install
npx playwright test
npx playwright show-report
```
On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution is blocked. If report port 9323 is occupied, use `npx playwright show-report --port 9324`.

## Project files
- [Test plan](documentation/Automation-Test-Plan.docx)
- [Test cases](documentation/Automation-Test-Cases.xlsx)
- [Execution report](documentation/Automation-Test-Execution-Report.docx)
- [HTML report](playwright-report/index.html)
- [Evidence](screenshots/)
- `tests/`, `utils/`, `playwright.config.js`: source and configuration.

## Notes
AT-011 previously failed due to a non-unique locator; cart-scoped assertions resolved the observed failure in retesting. AT-007 is not implemented; original IDs are retained. Results cover the scripted demo scenarios only. Dependencies are excluded from the archive and restored using npm ci.
