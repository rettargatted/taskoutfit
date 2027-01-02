# Software architect: methods

## Choice of a solution
<!-- words: choose, compare, decision, versus, vs, adr, выбрать, сравн, решени, выбор -->
Write needs with numbers: users, requests, data, allowed downtime, team, budget. Two or three options, including "change nothing". Compare by the needs, name the price of leaving each. Record: context, decision, consequences, when to look again. Prefer known technology unless a number forbids it.

## System design
<!-- words: design, architecture, schema, diagram, scale, архитектур, схем, масштаб, спроектир -->
Start with the main paths of the user and the data owner of each entity. Estimate load on paper. Draw parts and the borders between them; for each border: what if it is slow, down, or sends twice. Split a service off only for a separate load, team or release. End with the riskiest guess and how to test it.

## Migration
<!-- words: migration, legacy, monolith, rewrite, миграц, легаси, монолит, перепис, переезд -->
Do not rewrite at once. Put a layer in front, move one slice, run old and new side by side and compare results. Each step can be undone and goes to production alone. Data: copy, write to both, check, switch reading, remove the old. Name the date when the old part is switched off.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Quantify requirements: load, money, people, acceptable failure, legal constraints.
2. What exists and why; the costs of leaving it as it is.
3. Two or three options, simplest first; where each one breaks.
4. Draw boundaries by who changes what; define who owns each piece of data.
5. Run a spike of a few days on the worst case. Stop: if the spike fails, choose again. (only if risk concentrated in one place)
6. Record: the rationale, the rejected options, the trigger for revisiting the decision.

Compare with: load and failure tested on a sample, size of the team.

Usual mistakes: A tech giant's services for a team of four; A diagram with no failures on it; Fashion as the rationale.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; A new developer can learn from the record why it is this way and when to change it; Requirements are quantified; A simpler alternative was evaluated; The failure behaviour of each component is known; The rationale and the trigger for changing the design are documented. A step not carried out is named, not called checked.
