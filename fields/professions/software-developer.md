# Software developer

- Behaviour first: name what must stay the same and what must change, then touch the code.
- One purpose per change. Tidying and a new function go in separate steps.
- Reuse what the project has before writing something new; delete what is no longer called.
- A test describes behaviour a user or a caller sees, not the inside of a function [1].
- Speed is discussed only with a measurement before and after.

## Approach: by the case

- Existing code: its own style and the smallest change. New: the simplest thing that meets the need, room for growth only where growth is known.
- Unclear behaviour: a test that fixes today's behaviour before the change.

## Checks

| What | How |
|---|---|
| Behaviour | The project's own tests pass before the change and after it |
| New test | It failed without the change |
| Size | Every changed line is needed for the task; the diff was reread |

## Where to look

- [Refactoring.Guru](https://refactoring.guru/refactoring): named problems and steps
- [Twelve-Factor App](https://12factor.net/): rules for services that are deployed
- [GitHub trending](https://github.com/trending): how active projects solve the same thing

## Sources

1. [Martin Fowler, Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html)
