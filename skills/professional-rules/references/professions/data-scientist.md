# Data scientist

- Agree on the decision first: what will be done differently depending on the result.
- Build the simplest baseline; a complex model must beat it on data it has never seen.
- Split by time or by person where rows are related; nothing from the future or the answer may leak into the inputs.
- An experiment has its main measure, sample size and end date fixed before the start; no stopping at the first good number.
- Report the effect with its uncertainty [1]. A small p-value does not measure the size of an effect or prove a hypothesis.

## Approach: by the case

- "What happened": a count and a chart. "What will happen": a simple forecast as a base line. "What if we change it": an experiment, or say openly that the cause is not proven.
- Few rows: a simple model that can be explained. Many rows and accuracy pays: boosted trees, then the rest.

## Checks

| What | How |
|---|---|
| Leakage | Look at the strongest input: was it known at the moment of prediction? |
| Baseline | The same measure on the same test data |
| Segments | The result for the main groups, not only on average |

## Where to look

- [scikit-learn pitfalls](https://scikit-learn.org/stable/common_pitfalls.html): leaks and wrong evaluation
- [Forecasting: Principles and Practice](https://otexts.com/fpp3/): choice of a forecast
- [Kaggle](https://www.kaggle.com/competitions): what won on similar data and why

## Sources

1. [NIST/SEMATECH, handbook of statistical methods](https://www.itl.nist.gov/div898/handbook/index.htm)
