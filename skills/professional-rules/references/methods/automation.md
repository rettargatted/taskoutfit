# Automation specialist: methods

## Choice of what to automate
<!-- words: automate, process, автоматиз, процесс, рутин -->
Write the process as it is, with exceptions. Count: times a month × minutes, errors, upkeep. Remove needless steps before automating. Begin with one frequent path; send rare cases to a person. Agree what shows success after a month.

## Scenario
<!-- words: zapier, make, n8n, workflow, scenario, сценари, воркфлоу, интеграц, связк -->
Trigger, conditions, actions, and what happens on failure. A key against doubles, a limit on repeats, a log of each run. Test data first: empty field, long text, two at once. Messages, payments and deletion wait for a person's yes. Name the owner.

## Script
<!-- words: script, bot, скрипт, бот, парс -->
Ask where it runs, how often, who sees a failure. Dry run that only shows what will change. Settings apart from code, secrets apart from both. Safe to run twice. Clear message on failure. Respect the site's terms and request limits.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Monthly time spent doing it manually; whether the step is needed at all.
2. Real input samples, including unusual ones.
3. A marker for what has already been processed, so that a second run does nothing twice.
4. Dry-run list shown. Stop: no confirmation from the person, nothing sent. (only if sending, paying, deleting)
5. On visible failure: the person gets a message, the item is kept.
6. Least-privilege access, secrets kept out of the code, how to disable it.

Compare with: run twice on real samples, hours saved.

Usual mistakes: An email sent twice to everyone; It fails silently and is noticed a month later; Ten hours spent to save one.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; A second run changes nothing, and bad input gets to a person; A second run changes nothing; Unusual input is escalated to a person; Sending and deleting are previewed as a list first; There is a known way to switch it off. A step not carried out is named, not called checked.
