# Security engineer: methods

## Threat model
<!-- words: threat, risk, model, угроз, риск, модел -->
Draw data flows and trust borders. For each border ask: who can pretend, change, deny, read, block, gain rights. Rate by likelihood and harm. Give each high risk a control, an owner and a check. Begin with sign-in, rights to objects, secrets, uploads and outside parts.

## Review of an app
<!-- words: audit, review, vulnerab, owasp, pentest, аудит, уязвим, провер, безопасност -->
Only with the owner's written permission and scope. Go through access to other people's objects, injection, sign-in and sessions, secrets in code, outdated parts, settings, logs. Each finding: place, proof without harm, effect, severity, fix, how to verify it. Unconfirmed is marked so.

## Response to a breach
<!-- words: breach, hacked, leak, ransom, phishing, взлом, утечк, фишинг, хакн, утек, украл -->
Do not wipe: save logs and an image first. Contain (cut off accounts, keys, hosts), then find the way in, clean, restore from a copy made before it. Change secrets from a clean device. Keep a timeline. Check at once the legal terms for notice; for the GDPR it is 72 hours to the authority.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Written permission to test, with defined scope. Stop: none, only your own copy or defensive advice.
2. Contain it, preserve evidence, rotate keys, notify those who must be notified. (only if a break-in)
3. Identify what is valuable, who wants it and by which attack paths; worst first.
4. Prove the vulnerability safely, with a minimal proof of concept and no other people's data.
5. Fix the root cause and similar instances elsewhere; add a test that stays.
6. Rate severity for this system, not by the generic score.

Compare with: a repeat attack after the fix, known vulnerability lists.

Usual mistakes: A scanner's output submitted as a report; Only the demonstrated example blocked; Secret removed from the code but still valid.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The attack fails, the test stays, and the owner knows what residual risk remains; Permission was granted, with limits; The impact is described for this system; The root cause was fixed and similar cases were searched for; The attack was retested after the fix. A step not carried out is named, not called checked.
