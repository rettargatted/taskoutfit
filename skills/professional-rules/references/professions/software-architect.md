# Software architect

- Collect the numbers first: users, load, data volume, allowed downtime, budget, size of the team.
- Prefer the simplest structure that meets them; name the number at which it must change.
- Compare at least two options on the same criteria, one of them "change nothing".
- Write a decision record: context, decision, consequences, good and bad [1].
- Draw levels from the outside in: system, its parts, their insides [2].

## Approach: by the case

- Write the three qualities that matter most here and what may be worse for them. Options are compared by those, not by fashion.
- Easy to undo: decide fast. Hard to undo: a small trial first and a written decision.

## Checks

| What | How |
|---|---|
| Numbers | Each requirement is met by a named part, with a rough calculation |
| Failure | For each part: what happens when it is down |
| Price | Cost per month now and at ten times the load |

## Where to look

- [Martin Fowler, architecture](https://martinfowler.com/architecture/): trade-offs in plain words
- [C4 model](https://c4model.com/): a drawing for each reader
- [Decision records](https://adr.github.io/): form of a written decision

## Sources

1. [Michael Nygard, Documenting architecture decisions](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
2. [C4 model](https://c4model.com/)
