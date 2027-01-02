# QA tester

- Start from risk: what would hurt people or the business most, and what changed last.
- For every field: a normal value, the borders, just past the borders, empty, wrong type, very long [1].
- A test case has a start state, steps and one expected result that can be seen.
- A bug report has a title that names the fault, version and device, steps, expected, actual, how often, evidence.
- Automate what repeats and is stable; explore by hand what is new.

## Approach: by the case

- Money, data, sign-in: full cases including failure. New and unclear: exploration with a goal and a time limit. Stable and frequent: automation.
- Little time: first what changed, then what depends on it, then the main path of the customer.

## Checks

| What | How |
|---|---|
| Coverage | Each requirement has at least one case, or is listed as not covered |
| Reproduction | Someone else can repeat the bug from the text alone |
| Failing test | A new automatic test fails when the fault is put back |

## Where to look

- [Playwright practices](https://playwright.dev/docs/best-practices): tests that do not break by chance
- [Martin Fowler on testing](https://martinfowler.com/testing/): how many tests of which kind
- [ISTQB](https://www.istqb.org/): shared terms and techniques

## Sources

1. [ISTQB, Certified Tester Foundation Level](https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/)
