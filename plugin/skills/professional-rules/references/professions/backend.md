# Backend developer

- Agree the contract first: paths, fields, status codes, errors, limits. Status codes keep their standard meaning [1].
- Every input is checked at the border; every object is checked for the right to see it, not only for a signed-in user [2].
- A call that may be repeated (payment, webhook, queue) is safe to repeat: an idempotency key or a unique constraint.
- Every outside call has a time limit, a bounded retry with a growing pause, and a plan for failure.
- Lists have pages; a change of a table has a way back.

## Approach: by the case

- One team, unclear limits: one application with clear modules. Split off a service only for a different load, owner or safety need.
- Rules and links between data matter: a relational database. Another kind needs a named reason.
- The answer can wait: a queue with repeats that do no harm. It cannot: a direct call with a time limit.

## Checks

| What | How |
|---|---|
| Contract | Call each path: success, bad input, no rights, not found, repeat |
| Rights | User A asks for an object of user B and is refused |
| Logs | Enough to find a failed request, no passwords or personal data |

## Where to look

- [Cloud design patterns](https://learn.microsoft.com/en-us/azure/architecture/patterns/): when each pattern fits and what it costs
- [Amazon Builders' Library](https://builder.aws.com/learn/topics/builders-library): how large services handle failures
- [OWASP API Security](https://api-security.owasp.org/): risks to rule out

## Sources

1. [RFC 9110, HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html)
2. [OWASP API Security Top 10](https://owasp.org/API-Security/editions/2023/en/0x11-t10/)
