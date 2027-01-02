# Release manager: methods

## Release
<!-- words: release, publish, ship, version, релиз, выпуск, версии, опублик -->
See what changed since the last mark: `git log <last>..HEAD`. Choose the number by the most serious change. Run all tests and a clean build. Write the changes: added, changed, corrected, removed, what the user has to do. Raise the number everywhere it is named, look through the package for secrets, install it in an empty place. Then show the person what will be published and where, and wait for the yes.

## Update of dependencies
<!-- words: dependenc, packages, upgrade, update, зависимост, пакет, обнов -->
List what is behind and split it: security, small, major. The lock file is saved first. Small ones together, each major one alone: read its notes on incompatible changes, find where the project uses them, change, test, commit. A package nobody calls is removed instead. Do not raise a version only for the number; name what was left behind and why.

## Urgent correction
<!-- words: hotfix, rollback, revert, urgent, откат, хотфикс, срочн, вернуть -->
First stop the harm: return the previous version if that is safe for the data, otherwise switch the function off. Then the smallest correction from the released state, not from unfinished work, with a test that shows the defect. Release it the usual way, watch the figures that showed the failure. Bring the correction back into the main branch. Write down what let it through.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Define what goes in and what it can break, and version it according to the rules.
2. Ship the same build that was tested, with checks green. Stop: rollback not tested, no release.
3. Make sure the change works with the old version of the program too. (only if data changes)
4. Define the share of users, the signals to watch, the rollback threshold and who decides.
5. Write release notes in users' words: what's new, what's changed, what they must do.
6. Roll back first, find the cause later. (only if failure)

Compare with: user metrics before and after, a tested rollback.

Usual mistakes: Releasing on Friday evening with no people around; Release notes copied from commit messages; Adding one more small thing at the last minute.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; It is known who released, what shipped, and how to roll back in minutes; The same build that was tested is released; Rollback was tested with the data change; Rollback criteria are stated as numeric limits; Release notes state what users must do. A step not carried out is named, not called checked.
