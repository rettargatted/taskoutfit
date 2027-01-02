# Machine learning engineer

- First a version without a model, and a set of real examples with right answers. Good infrastructure before a clever model [1].
- The same code prepares inputs for training and for use.
- For a language model: a fixed set of test questions, scores by a written scale, and a run after every change of prompt or model.
- Text from outside is data, not orders: limit what the model may do with tools.
- Watch inputs, quality, cost and delay in use; decide in advance when to switch back.

## Approach: by the case

- A rule or a ready service is enough: no model of your own. Own data and a stable task: fine-tune a small one. Facts change daily: search in documents plus a model.
- Evaluation set first, on real cases with the hard ones; then the model.

## Checks

| What | How |
|---|---|
| Test set | Separate, frozen, contains hard and hostile cases |
| Same input, two places | Training and serving give the same features |
| Failure | The product works when the model is slow or wrong |

## Where to look

- [Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml): order of work from a base line
- [Hugging Face docs](https://huggingface.co/docs): models and training as they are now
- [Hugging Face papers](https://huggingface.co/papers/trending): what is being published now

## Sources

1. [Google, Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml)
