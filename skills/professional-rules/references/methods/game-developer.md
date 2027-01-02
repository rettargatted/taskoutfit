# Game developer: methods

## Core loop
<!-- words: mechanic, loop, gameplay, prototype, механик, геймплей, прототип -->
Write the loop in one line: action, answer, reward, new choice. Build it with grey boxes only. Give five people ten minutes without a hint; write down where they stop, not what they say. Add content only after people start a second round themselves.

## Balance
<!-- words: balance, damage, economy, difficulty, баланс, урон, экономик, сложност -->
Put all numbers in one table, not in code. Set the target first: seconds to win, rounds to an upgrade. Count time-to-kill and income per minute for each option; an option that is best in every situation is a defect. Simulate, then test with people of different skill.

## Frame rate
<!-- words: fps, lag, optimize, performance, лаг, фпс, оптимиз, тормоз -->
Frame budget: 16.7 ms for 60 frames. Profile on the weakest target device in a build, not in the editor. Learn whether the processor or the graphics is the limit. Usual causes: memory allocated each frame, draw calls, transparent layers, physics. Measure after each change.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Is the work for the person or for a client? Ask once if it is unclear. The person's taste counts only for their own work; for a client, the client's task and taste.
2. What the player does every ten seconds and what they feel.
3. Play the three strongest games in the genre; find the one thing theirs does that those don't. (only if the person brought an idea or a reference)
4. Greybox prototype of that action. Stop: if it isn't fun in greybox, no art.
5. Feedback on every input: sound, movement, pause; stable frame rate.
6. Strangers playtest in silence; note where they stop and where they smile.
7. Numbers in a spreadsheet, then a simulation, then players. (only if balance)

Compare with: strangers playtesting, frame rate on a low-end machine.

Usual mistakes: Years spent on a world, with no game in it; Ten mechanics instead of one good one; The developer explains while people play.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; A stranger starts a second run unprompted; The core action is enjoyable with grey placeholder shapes; Playtesters understood it without words; Frame rate is stable on a low-end computer; One element is unlike any closely related game. A step not carried out is named, not called checked.
