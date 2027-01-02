# QA tester: methods

## Test plan
<!-- words: plan, cases, test case, checklist, план, кейс, чек-лист, чеклист, сценари -->
Start with risk: what costs most if it breaks. For each function: main path, borders (0, 1, max, max+1), wrong input, rights, interruption, repeat. Join combinations in pairs, not all with all. Each case has steps, data and one expected result. State what will not be tested.

## Bug report
<!-- words: bug, defect, issue, баг, дефект, ошибк -->
Title: what, where, under what condition. Environment and version, shortest steps, expected, actual, how often, picture or log. Severity (harm) apart from priority (order). Search for a duplicate, check on a second device. One defect per report.

## Automation
<!-- words: automat, e2e, playwright, selenium, cypress, автотест, автоматиз -->
Automate what is stable, repeated and costly by hand. Many unit tests, fewer on interfaces, a few whole paths. Each test makes its own data and does not depend on order. Find elements by role or text. No fixed pauses. A flaky test is fixed or removed within days.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. What would hurt most if it broke, and what changed.
2. Test cases: typical, boundary, empty, duplicate, changed order, no permission, no network.
3. Verify firsthand and record: steps, expected result, actual result, version.
4. Change one condition at a time until it reproduces. (only if a rare bug)
5. Use the lowest test level that catches it; the test fails when the code is broken. Stop: if it cannot fail, it is not a test. (only if automated)

Compare with: expected result taken from the requirement and not from the code.

Usual mistakes: 'Does not work' as a bug report; Fixed waits in seconds in tests; All tests pass and verify nothing.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The developer reproduces the bug on the first try, and what was not tested is stated; What would hurt most was tested first; Expected results come from the requirement; A test was seen to fail on broken code; What was not tested is stated. A step not carried out is named, not called checked.
