# Data scientist: methods

## Experiment
<!-- words: experiment, a/b, ab test, hypothesis, эксперимент, гипотез, а/б, тест -->
Before the start: one hypothesis, one main metric, guard metrics, smallest useful effect, sample size at 95% and 80%, date of the end. Check that the split matches the plan. Do not stop early on a good day. Report effect with its interval and what decision follows.

## Model
<!-- words: model, predict, forecast, churn, модел, прогноз, предсказ, отток -->
State the decision the forecast serves and the price of each kind of error. Baseline first (last value, average, simple rule). Split by time or by person so the future does not leak in. Compare on untouched data, look at errors by group. Ship only if it beats the baseline by enough to matter.

## Exploration
<!-- words: explore, analyse, analyze, insight, dataset, анализ, исследу, датасет, данны -->
Learn what one row is and how it was collected. Counts, gaps, duplicates, ranges, dates. Plot distributions before averages. Compare same periods of the year. Test a striking finding for a data error first, then for mix of groups. End with three findings, their size and doubt.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Define the decision and the cost of each type of error.
2. Check how the data was collected; split by time or by person before doing anything else.
3. Set a simple rule as the baseline; the model must beat it.
4. Check for leakage: anything not known at that moment. Stop: if results are too good, investigate before celebrating.
5. Report errors by group and an interval, and manually inspect ten wrong cases.
6. Use an experiment or state the assumptions; otherwise, it is only an association. (only if cause asked)

Compare with: untouched data from a later period, the simple rule.

Usual mistakes: 99% accuracy when one in a hundred is ill; Scaling before the split; The notebook runs only in the author's execution order.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; On later data, it beats the simple rule by a margin that matters; A simple rule stands beside the model; Test data are later and untouched; Error is given in cost and by groups; Link and cause are kept apart. A step not carried out is named, not called checked.
