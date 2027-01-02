# Machine learning engineer: methods

## Training
<!-- words: train, fine-tune, finetune, обуч, дообуч, датасет -->
Fix data version, code, seed. Learn a tiny batch by heart to prove the code works, then the full set. Watch training and validation together; change one thing per run and log it. Check overlap between training and test data. Weigh quality against price of a run.

## Service with a model
<!-- words: deploy, serve, inference, latency, деплой, инференс, продакшн, внедр -->
Set limits for time, memory and price per request. The same preparation code for training and work. Start in the shadow, then a small share. Record input, output, version. Watch drift of inputs and quality on labelled samples. Have a simple fallback and a way back.

## LLM application
<!-- words: llm, rag, prompt, agent, embedding, промпт, агент, нейросет -->
Collect 30–50 real questions with right answers before tuning. Measure search apart from the answer: is the needed passage found at all. Require a reference to the source and allow "not found". Test hostile text inside documents. Count price and time per answer. Every change is run on the same set.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Try a rule or an off-the-shelf model first; define which metric result would stop the work.
2. Keep the test set fixed and free of duplicates from the training data; include the cases that matter to the user.
3. Overfit a small subset and inspect one batch by eye. Stop: if the model does not memorize it, look for the bug. (only if before long training)
4. Make one change per run; record the seed, data, code and cost.
5. Use the same preprocessing as in training, measure p99 latency and have a fallback. (only if service)
6. Monitor for drift; keep a rollback to the old model.

Compare with: the fixed test set, the off-the-shelf model, current documentation.

Usual mistakes: Model selected on the test set many times; Preprocessing differs in production; A large model used where a rule was enough.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The result reproduces with a different seed and holds up in production at the agreed latency and cost; A rule-based or ready model is the baseline; The test set is fixed and has no overlap with training data; Serving prepares data the same way training does; Time, cost and the rollback path are known. A step not carried out is named, not called checked.
