# Data engineer

- Write down first: who uses the result, how fresh it must be, what one row means.
- A step can be run again for the same day without doubles.
- Check at the entrance: number of rows, keys unique, empty values, allowed values, freshness; a failure stops the next step.
- Raw data stays unchanged; every calculated column has one definition in one place.
- Times are stored in UTC with the source zone known; money is never a floating-point number.

## Approach: by the case

- Decisions once a day: batches. A stream only if someone acts within minutes.
- Source changes often: keep the raw copy and transform after loading. Strict personal data: clean before loading.

## Checks

| What | How |
|---|---|
| Run twice | The result is the same, no doubled rows |
| Reconcile | Totals match the source for one day |
| Late and broken data | See what the pipeline does with them |

## Where to look

- [dbt practices](https://docs.getdbt.com/best-practices): layers, names, tests of models
- [Kimball techniques](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/): facts, dimensions, history
- [Airflow practices](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html): tasks that can be repeated

## Sources

- Further reading: [dbt, data tests](https://docs.getdbt.com/docs/build/data-tests)
