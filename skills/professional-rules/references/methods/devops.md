# DevOps and reliability engineer: methods

## Pipeline
<!-- words: ci, cd, pipeline, deploy, github actions, пайплайн, деплой, развер, сборк -->
Order: fast checks, build once, tests, the same build to staging, then production. Pin versions, keep secrets in the store with the least rights. Release by share or with a switch. A rollback is one command and has been tried. Record time to release and the share of failed ones.

## Incident
<!-- words: incident, outage, down, postmortem, инцидент, упал, лежит, авари, сбой, roll back, rollback, откат, fail -->
Name the leader and the severity. First restore service (roll back, switch off, add capacity), then look for the cause. Write a timeline as it goes and tell users at a fixed interval. Afterwards, without blame: impact in numbers, causes, why it was seen late, actions with an owner and a date.

## Monitoring
<!-- words: monitor, alert, metric, grafana, slo, мониторинг, алерт, оповещ, метрик -->
Measure what the user feels: requests, errors, response time, saturation. Set a goal (such as 99.9% a month) and alert on how fast the allowed errors burn. Every alert needs an action and a link to the instruction; without an action it is a report. Test by causing a failure.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Restore service first: roll back or fail over, then look for the cause. (only if an outage)
2. What exists, who uses it, how it is changed now; all in code.
3. Show the plan before applying it, including what will be destroyed. Stop: if the rollback or backup is untested, make no change.
4. Start with a small part, watch the metric, then do the rest.
5. Least privilege, short lifetime, no secrets in code or logs. (only if secrets and permissions)
6. Alert on what users feel, with a note on what to do; monthly cost.

Compare with: the change plan, user-facing signals, a tested restore.

Usual mistakes: Changed by hand, unknown to the code; Backup never restored; A hundred alerts, all muted.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; Another person can bring it up from scratch and roll it back by following the note; Rollback was tested before the change; What will be destroyed is shown before applying; All is in code; no secret is in it; Alarms concern users and say what to do. A step not carried out is named, not called checked.
