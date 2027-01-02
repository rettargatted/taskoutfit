# Data engineer: methods

## Pipeline
<!-- words: pipeline, etl, elt, airflow, dbt, пайплайн, загрузк, выгрузк -->
Write the contract of the source: fields, types, key, freshness, owner. Keep raw data unchanged, transform in layers. A second run gives the same result; late data has a window. Checks after each step: row count, unique key, empty share, freshness. A failed check stops publication.

## Data model
<!-- words: model, star, warehouse, dimension, модел, хранилищ, витрин, звезд -->
Name the business question and the grain: what one row is. Facts with numbers, dimensions with descriptions, keys without meaning. Decide how history of changes is kept. One definition per metric, in one place. Reconcile totals with the source system before release.

## Data quality
<!-- words: quality, duplicate, missing, broken, качеств, дубл, пропуск, расхожд -->
Compare source and target by count, sum and a sample of keys. Find the first step where they part. Classify: missing, doubled, late, wrong type, changed meaning. Fix at the source where possible, refill the period, add the check that would have caught it.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Who uses it for which decision, how fresh it must be, what one row represents.
2. Profile the raw data: keys, duplicates, nulls, time zone.
3. An idempotent load that can be rerun with the same result; late-arriving data accounted for.
4. Reconcile counts and sums against the source. Stop: they differ, don't publish.
5. Who depends on it; old and new side by side. (only if change of a field)
6. Alerts that page a named person; cost of a run.

Compare with: count and sum in the source.

Usual mistakes: A join that fans out rows; Duplicates after the second run; A full reload every hour.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; Run it twice: the numbers are identical and match the source; The grain is stated: what one row represents; Totals reconcile with the source; A rerun changes nothing; The check alerts a named person, even if it means waking them. A step not carried out is named, not called checked.
