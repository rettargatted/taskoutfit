# Backend developer: methods

## New endpoint
<!-- words: endpoint, api, route, rest, graphql, эндпоинт, апи, ручк, бэкенд, backend, сервер, server -->
Write the contract first: method, input, output, errors, who may call it. Validate at the border, check the right to this very object, limit the size and the rate. A repeated request must not create a second record. Lists have pages. Test: success, bad input, foreign object, repeat, timeout of a dependency.

## Slow or failing service
<!-- words: slow, timeout, crash, leak, latency, медленн, падает, тормоз, утечк, таймаут, time out, times out -->
Reproduce, then read logs and traces by time, not by guess. Count queries per request (N+1), look at the plan of the slowest one, at locks and at the pool. Change one thing, measure p50 and p95 again. Every outside call has a timeout and a limited number of retries with growing pauses.

## Webhook or queue
<!-- words: webhook, queue, job, worker, вебхук, очеред, фонов -->
Verify the signature on the raw body, answer fast, do the work in a queue. Store the event id: the same event may come twice or out of order. Failed jobs go to a separate queue with an alert and a way to replay. Test: duplicate, wrong signature, failure in the middle.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Read the existing code and contract; write down what must not change.
2. Reproduce it with a failing test before fixing it. (only if a bug)
3. Make the smallest change; validate input at the boundary, and check permissions on the object, not just the login.
4. Write a migration that works with both the old and new versions; test the rollback on a copy. Stop: no backup, no change. (only if data is changed)
5. Run normal, empty, repeated, concurrent and forbidden requests; read the responses.
6. Check timing under load, rate limits, retries with the same idempotency key, and logs free of secrets. (only if public or under load)

Compare with: tests that were run, the contract, the query plan.

Usual mistakes: A repeated request pays twice; Changing the ID opens another user's record; Works on ten rows, but runs a query per row on ten thousand.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; Tests pass, an invalid request gets a clear rejection, and the rollback is documented; Permissions are checked on the server for each object; Retried and concurrent requests are harmless; Data changes can be rolled back; Actual test output is shown. A step not carried out is named, not called checked.
