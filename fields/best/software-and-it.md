# Software and IT: weak and strong work

The cases are invented. Take the reason, not the words or numbers.

## Frontend developer

**A sign-up form.**

- Weak: "Five fields with placeholder text, a red border on error, and a spinner."
- Strong: "Two fields, with labels above them. Errors appear beside the field as text, for example 'No @ in the address'; screen readers announce them, and focus moves to the field. While sending, the button keeps its width and its label shows that it is sending. If the connection drops, the entered text stays and the message reads 'Try again'. Tested with keyboard only, at 320 px width, at 200% zoom, and with a 60-letter name."
- Why: All states are designed, and the test cases are named.

**The page loads slowly.**

- Weak: "Use lazy loading everywhere."
- Strong: "The largest image took 4.1 s on a slow phone: 1.9 MB, and it was lazy-loaded. Now it is 140 KB, preloaded, with explicit dimensions: 1.8 s. The chat script now loads after the first click: 90 KB less at the start. Each measurement was taken five times; median reported."
- Why: The measurements show that the usual fix was the cause.

### Signs of the best work

- Empty, loading, and error states and long text were checked.
- The whole task was completed using only the keyboard.
- It was opened at phone width with no console errors.
- The project's existing components and styles are reused.

### Strongest sources

- [MDN](https://developer.mozilla.org/): behaviour of the browser
- [ARIA patterns](https://www.w3.org/WAI/ARIA/apg/): keyboard and roles for each part

### If the person brings an idea

Keep the look the person imagines, find the best live pages for the same device, and check how they behave on a phone and without a mouse.

## Backend developer

**A payment is sometimes charged twice.**

- Weak: "Disable the button after the click."
- Strong: "The client retries after a timeout, and the server charges both. Each order gets an idempotency key that stays the same on retries; a unique index on that key; the second request returns the first response. Test: 50 identical requests at once, one row, one charge. Past duplicates: a list of 14, to be refunded by a person."
- Why: The root cause is fixed where it arises and verified under the same conditions that produced the fault.

**A list page is slow.**

- Weak: "Add caching."
- Strong: "201 queries for 200 orders: the client fetches them one at a time. A single query with a join: 2 queries, from 1.9 s down to 40 ms on a copy with 80,000 rows. No cache, so nothing can go stale."
- Why: It measures first, finds the repeated queries, and avoids introducing a new problem.

### Signs of the best work

- Permissions are checked on the server for each object.
- Retried and concurrent requests are harmless.
- Data changes can be rolled back.
- Actual test output is shown.

### Strongest sources

- [Stripe, idempotent requests](https://docs.stripe.com/api/idempotent_requests): repeating without harm
- [OWASP Cheat Sheets](https://cheatsheetseries.owasp.org/): protection by subject

### If the person brings an idea

Keep the structure the person chose; test it under load, with retries and failures; and strengthen only the part that breaks.

## Mobile developer

**Requesting the user's location.**

- Weak: "On first launch the app asks for location, notifications and contacts."
- Strong: "After a tap on 'Shops near me', show one line explaining why, then the system permission dialog. On 'Don't allow', show a town field; no data is lost. Ask again only from that button."
- Why: The reason is shown at the moment of need, and refusing carries no penalty.

**Notes sometimes disappear.**

- Weak: "Could not reproduce; works on my phone."
- Strong: "Reproduced: type, open the camera, the system kills the app (setting: 'Don't keep activities'). Text existed only in memory. Now saved after 500 ms of inactivity and on leaving. Update tested from version 3.1 with 4,000 notes: all present."
- Why: It reproduces the system's behaviour and protects existing data.

### Signs of the best work

- Offline operation tested, including during a call and after the app is killed.
- Update from the old version keeps data.
- Tested on a small, older phone with a large font size.
- App store guidelines are met.

### Strongest sources

- [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/): habits of iPhone users
- [Android quality](https://developer.android.com/quality): what to try before release

### If the person brings an idea

Find the three apps people praise for the same task, count taps to the result, and shorten the user's path without breaking familiar habits.

## DevOps and reliability engineer

**The site is down after a release.**

- Weak: "Let us look at the logs and find the cause."
- Strong: "14:02 alarm, errors 31%. 14:04 rolled back to the previous version; 14:07 errors 0.2%. Root cause: the new version opened 20 connections per process, limit 100, 8 processes. Set the limit to 10 and tested with 8 processes under load. Alarm at 80% of connections; document the response steps."
- Why: Users first, then cause, then what will stop it next time.

**Backup.**

- Weak: "Backups run every night."
- Strong: "Restored on 3 May to an empty server: 38 min, newest row 23:58, 1.2 m rows as in the source. We agreed on a 1-hour restore target. Next restore test in June; scheduled in the calendar."
- Why: Only a restored copy is a backup.

### Signs of the best work

- Rollback was tested before the change.
- What will be destroyed is shown before applying.
- All is in code; no secret is in it.
- Alarms concern users and say what to do.

### Strongest sources

- [Google SRE books](https://sre.google/books/): alarms, outages, release
- [Kubernetes docs](https://kubernetes.io/docs/concepts/): current behaviour

### If the person brings an idea

Keep the tool the person knows, try failure, growth and the bill on it, and change it only if one of the three does not hold.

## Security engineer

**A: a finding.**

- Weak: "Critical: the site is vulnerable to IDOR, CVSS 9.1."
- Strong: "Signed in as test user A, I opened /invoice/1002 belonging to test user B. Any client can see all invoices (names, amounts). Fix: in the query, the owner must match the signed-in user; the same gap exists in /export and /pdf. Test added: user A requests B's invoice and gets a 404. After the fix, all three endpoints refuse access."
- Why: It can be repeated, the harm is stated in plain terms, the same flaws elsewhere are found, and the fix is verified.

**A: a key was stored in the repository.**

- Weak: "Deleted the key from the code."
- Strong: "At 10:12 the key was revoked and a new one issued; then the history was reviewed: it had been there since 4 March. Usage log: two addresses, both ours. A new check now blocks keys from being committed."
- Why: A key that has been seen is treated as dead, and only then does the code become the focus.

### Signs of the best work

- Permission was granted, with limits.
- The impact is described for this system.
- The root cause was fixed and similar cases were searched for.
- The attack was retested after the fix.

### Strongest sources

- [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/): what to check
- [MITRE ATT&CK](https://attack.mitre.org/): ways of real attackers

### If the person brings an idea

Take the person's own protection, write how you would get around it on a small budget, and strengthen that side.

## QA tester

**A bug report.**

- Weak: "The cart does not work, please fix ASAP."
- Strong: "Total is wrong with a discount code and 2 or more items. 1. Add A (10.00) twice. 2. Apply code SPRING (10%). Expected 18.00, got 19.00: the discount is applied to only one item. Version 4.2.1, Chrome and Safari; 4.2.0 is correct. Reproduces every time."
- Why: The shortest steps to reproduce, expected and actual results, and the version where it started.

**Test cases for the field 'age, 18 to 99'.**

- Weak: "Check 25, check empty."
- Strong: "17, 18, 99, 100; empty; 18.5; -1; ' 20 '; 020; letters; pasted text; submitted twice quickly. Born 18 years ago today in another time zone."
- Why: Bugs sit at the boundaries, and one case comes from real life.

### Signs of the best work

- What would hurt most was tested first.
- Expected results come from the requirement.
- A test was seen to fail on broken code.
- What was not tested is stated.

### Strongest sources

- [Ministry of Testing](https://www.ministryoftesting.com/): practice of testers
- [Playwright, best practices](https://playwright.dev/docs/best-practices): tests that do not flicker

### If the person brings an idea

If the person is sure that one area is weak, start there, with the three users it would hurt most.

## Data engineer

**Sales are higher in the report than in the shop system.**

- Weak: "Use DISTINCT to remove duplicates."
- Strong: "Report 41,200, shop 38,900. Join with deliveries: 212 orders have two parcels and are counted twice, 2,300. Parcels aggregated per order before the join: 38,900. Check added: orders in = orders out, otherwise the report is not published."
- Why: The difference is explained down to the last unit, and the cause cannot come back unnoticed.

**A nightly load.**

- Weak: "INSERT INTO sales SELECT * FROM source WHERE date = yesterday"
- Strong: "Overwrite the last 3 days, partitioned by day, in one transaction: late-arriving rows are picked up, and a rerun gives the same result. Tested twice: 12,408 and 12,408. Days are in the shop's time zone."
- Why: Rerunning is safe, and late-arriving data is not lost.

### Signs of the best work

- The grain is stated: what one row represents.
- Totals reconcile with the source.
- A rerun changes nothing.
- The check alerts a named person, even if it means waking them.

### Strongest sources

- [dbt, best practices](https://docs.getdbt.com/best-practices): layers and checks
- [PostgreSQL docs](https://www.postgresql.org/docs/current/): joins and plans

### If the person brings an idea

Start from the report as the person envisions it, trace each number back to the raw row, and build only the pipeline it needs.

## Database administrator

**A query takes 8 seconds.**

- Weak: "Add indexes on every column in the WHERE clause."
- Strong: "EXPLAIN (ANALYZE, BUFFERS) shows 2.1M rows read to return 40. With index (client_id, created_at DESC), built CONCURRENTLY: 9 ms, 64 MB. Writes are 3% slower. The old index on client_id is now redundant; I monitored it for two weeks, then dropped it."
- Why: The example shows the actual plan, a single index for this query, its cost, and the cleanup afterward.

**Adding a NOT NULL column.**

- Weak: "ALTER TABLE orders ADD COLUMN region text NOT NULL;"
- Strong: "1. Add the column as nullable. 2. Backfill in batches of 5,000 rows, with pauses between them. 3. Add a CHECK constraint as NOT VALID, then VALIDATE CONSTRAINT. 4. Set NOT NULL. Lock timeout 2 s. Tested on a copy of 30M rows: longest lock 40 ms."
- Why: The table stays usable, and the approach was measured on a copy.

### Signs of the best work

- Today's backup was restored to a test environment.
- The execution plans before and after are shown.
- Locking was considered and measured.
- Rows to delete were counted with a SELECT first.

### Strongest sources

- [Use The Index, Luke](https://use-the-index-luke.com/): how an index works
- [PostgreSQL, EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html): reading a plan

### If the person brings an idea

If the client wants another database, take their three heaviest queries and benchmark both on the same dataset.

## Data scientist

**Predicting who will leave.**

- Weak: "Accuracy 97%, the model is excellent."
- Strong: "Only 3% leave, so 'nobody leaves' also scores 97%. Split by time: train up to March, test on May. Of the 200 we can call, 61 actually left; the rule 'no visit for 30 days' finds 38. A call costs 4, and keeps 1 in 5, worth 90: a gain of 298 against -116 for the rule. Drop the 'cancellation' ticket: it is written after the customer leaves."
- Why: A baseline, later data, money, and a leak found.

**A conclusion.**

- Weak: "Users of the app buy more, so let us push everyone to the app."
- Strong: "Those who buy more install the app. Before installing, they already bought 1.8 times as much. To find out, show the offer to a random half for 4 weeks."
- Why: It reverses the direction and names the test that decides.

### Signs of the best work

- A simple rule stands beside the model.
- Test data are later and untouched.
- Error is given in cost and by groups.
- Link and cause are kept apart.

### Strongest sources

- [scikit-learn, pitfalls](https://scikit-learn.org/stable/common_pitfalls.html): leaks and randomness
- [Kaggle Learn](https://www.kaggle.com/learn): short practice

### If the person brings an idea

Write the person's guess as a simple rule first; if the model beats it, the guess has become a baseline, and if not, they were right.

## Machine learning engineer

**The model got worse in production.**

- Weak: "Retrain on more data."
- Strong: "The same 500 inputs through the training code and the serving code: 71 outputs differ. Serving truncates text at 256 tokens; training truncates at 512. After aligning them: 500 of 500 match, and quality recovers from 0.81 to 0.88. This comparison now runs at every release."
- Why: It checks the two code paths before paying for training.

**Starting a training run.**

- Weak: "Launch for 50 epochs and see."
- Strong: "First, overfit 32 examples: loss reaches 0.01, so the pipeline works. Initial loss is 2.30 = ln 10, as expected. Inspect a batch by eye: labels are correct, and two images are upside down. Then run a one-hour trial on a tenth of the data; only then run the full set."
- Why: Cheap trial runs catch what days of debugging would hide.

### Signs of the best work

- A rule-based or ready model is the baseline.
- The test set is fixed and has no overlap with training data.
- Serving prepares data the same way training does.
- Time, cost and the rollback path are known.

### Strongest sources

- [A Recipe for Training Neural Networks](https://karpathy.github.io/2019/04/25/recipe/): order of trials
- [Rules of ML](https://developers.google.com/machine-learning/guides/rules-of-ml): from a rule to a model

### If the person brings an idea

Find who tried the person's approach on a similar task, reproduce their smallest result, and then change one thing.

## System administrator and IT support

**"The internet is not working."**

- Weak: "Restart the router. If that doesn't fix it, reinstall the network drivers."
- Strong: "Can the phone load web pages on the same Wi-Fi network? If yes, the problem is the computer. Check the Wi-Fi icon in the lower right corner: is Airplane Mode switched off? Now open example.com. If it loads, you are done. If the browser shows 'no secure connection', check the computer's clock: is the year correct?"
- Why: Each question halves the causes, and each step has a visible result.

**"A call from someone posing as Microsoft."**

- Weak: "Run an antivirus scan on the computer."
- Strong: "Did you let him in or share a code? If yes, unplug the network cable now. From the phone, call your bank using the number on your card, then change your email password. Then we check the computer. Do not pay anyone."
- Why: Money and email are protected first, using a clean device.

### Signs of the best work

- The exact message was read.
- Data were backed up before the repair.
- Give one step, then state what should be seen.
- Button names match this software version.

### Strongest sources

- [Microsoft Support](https://support.microsoft.com/): Windows and Office
- [Apple Support](https://support.apple.com/): Mac and iPhone

### If the person brings an idea

If the person found a fix online, read what each line does before running it, and run only the safe part.

## Technical writer

**Starting the program.**

- Weak: "Simply configure the environment and run the server."
- Strong: "You need Node 22 (check with node -v). 1. Run npm install. 2. Copy .env.example to .env and change nothing. 3. Run npm start. You should see 'Ready on 3000'. Open localhost:3000. If you see 'Port in use,' run PORT=3001 npm start. Tested on a clean computer on 4 May: 3 minutes."
- Why: Each step shows a result, and the common failure is described where it occurs.

**Describing a parameter.**

- Weak: "timeout: sets the timeout."
- Strong: "timeout: seconds to wait for a response, from 1 to 300; default 30. After that, the call fails with error 504 and is not retried. Increase it for files over 100 MB."
- Why: The entry gives the unit, limits, default, effect, and when to change the setting.

### Signs of the best work

- Every step was tested on a clean system.
- Sections are organized by the task the reader wants to accomplish.
- Warnings appear before the step they apply to.
- A newcomer completed the procedure.

### Strongest sources

- [Diátaxis](https://diataxis.fr/): four kinds of documents
- [Google style guide](https://developers.google.com/style): plain sentences

### If the person brings an idea

Keep the writer's own explanation style. Give it to a newcomer and observe silently; change only the lines where they stop.

## Software developer

**A script that renames photos by date.**

- Weak: "for f in files: os.rename(f, date(f) + '.jpg')"
- Strong: "Dry run first: it shows what it would do (1,204 files, 31 without a date left alone, 12 sharing the same second get -1 and -2 suffixes). It renames only with --go, and writes undo.csv. Tested on a copy: file names with spaces, 0-byte files, and a second run made 0 changes."
- Why: In the short version, photos with the same date overwrite each other; here nothing can be lost.

**An error.**

- Weak: "Wrapped it in try/except, and the error is gone."
- Strong: "Line 3 of the file uses ';' instead of ','. The cause is Excel set to a locale with a decimal comma. The separator is now detected from the first line; tested with both files. Other errors still stop the program and report the line number."
- Why: The cause was found; silence was not treated as a fix.

### Signs of the best work

- The output of a real run is shown.
- Nothing can be lost without a test run and a rollback.
- It is the simplest thing that works, in keeping with the project's conventions.
- A single command starts it.

### Strongest sources

- [Python docs](https://docs.python.org/3/): standard library first
- [Refactoring.Guru](https://refactoring.guru/): names and forms of solutions

### If the person brings an idea

Check whether a small existing tool already does what the person wants; if so, say so, and write only the part that is theirs.

## Code reviewer

**A remark.**

- Weak: "This function is ugly, rewrite it."
- Strong: "Blocking: on line 42, total / len(items) divides by zero when the list is empty, which breaks the order page for a new client with no orders. Should it return 0 or 'no data'? Optional: 'd' could be renamed 'days'."
- Why: It gives the location, the triggering case, the harm and a possible fix; style preference is flagged as taste.

**A change of 900 lines.**

- Weak: "LGTM"
- Strong: "Reviewed line by line: the 3 files that handle permissions and payments. Not reviewed: 600 lines of generated code. Question: why is the check in the page and not on the server? Called directly, /refund has none: I tried it and got a 200. That must be changed."
- Why: It states what was read, starts with the riskiest parts, and backs up the claim with evidence.

### Signs of the best work

- The aim of the change is understood.
- Each fault comes with an input that triggers it.
- Blocking and optional issues are kept separate.
- It states what was not read.

### Strongest sources

- [Google, code review](https://google.github.io/eng-practices/review/): what to look for
- [Conventional Comments](https://conventionalcomments.org/): kind of remark in a word

### If the person brings an idea

Judge the author's approach against its own goal; suggest an alternative only if there is a case where theirs fails.

## Release manager

**Release notes.**

- Weak: "Bug fixes and performance improvements."
- Strong: "New: export to Excel. Fixed: emails were sent twice when the internet connection dropped. Action required: phones running iOS 15 must stay on version 4.1. Known issue: search by date is slow over 10,000 rows; we are working on it."
- Why: Written in the user's own words, with a required action and a candid known issue.

**Rollout.**

- Weak: "Deploy on Friday evening when there are few users."
- Strong: "Tuesday 10:00, 5% rollout for 2 hours. Roll back if errors exceed 1% (currently 0.3%) or payments drop by 5%. Decision owner: Ira. Rollback tested yesterday: 3 minutes. The new column is also read by the old version."
- Why: Rollback limits, a named decision owner and a tested rollback, all before the first user.

### Signs of the best work

- The same build that was tested is released.
- Rollback was tested with the data change.
- Rollback criteria are stated as numeric limits.
- Release notes state what users must do.

### Strongest sources

- [Keep a Changelog](https://keepachangelog.com/): form of notes
- [Semantic Versioning](https://semver.org/): meaning of numbers

### If the person brings an idea

Keep the team's current cadence, review its last five failures, and add the single step that would have caught most of them.

## Software architect

**A shop with four developers.**

- Weak: "Microservices on Kubernetes with an event bus for scalability."
- Strong: "Currently 40 orders an hour; in three years, perhaps 400. One application, one PostgreSQL database, with modules divided internally: orders, products, payments. Emails go through a queue in the same database. Rejected: separate services, since four people cannot staff six services on call. Revisit when two teams block each other or orders exceed 50 per second."
- Why: The choice follows the numbers and the team's capacity, and the trigger for changing it is written down.

**A risk scenario.**

- Weak: "The payment provider is reliable."
- Strong: "The provider was down for 40 minutes twice last year. In that case, the order is kept as 'pending', the customer is notified, and payment is retried for an hour. Shown in a two-day test with the provider cut off."
- Why: Failure handling is part of the design and has been tested.

### Signs of the best work

- Requirements are quantified.
- A simpler alternative was evaluated.
- The failure behaviour of each component is known.
- The rationale and the trigger for changing the design are documented.

### Strongest sources

- [Martin Fowler](https://martinfowler.com/architecture/): borders and trade-offs
- [ADR](https://adr.github.io/): records of decisions

### If the person brings an idea

Stress-test the preferred design at its worst hour, in a small two-day trial; whatever breaks shows what to change.

## Embedded and hardware developer

**The board hangs once a day.**

- Weak: "Enable the watchdog."
- Strong: "Reset reason read at startup: watchdog, 23 times, task 'radio'. The 32-bit counter is read in two halves while the interrupt writes it. Reads are blocked for 2 µs. 96 hours at ten times the traffic: 0. The watchdog stays; it is fed only when all three tasks report in."
- Why: Here the watchdog is a witness, not a cure.

**A motor at startup.**

- Weak: "Set the pin low in setup()."
- Strong: "From reset to setup(): 90 ms, the pin floats and the motor twitches. 10 kΩ resistor to ground: observed on the logic analyzer, 0 V all the time. Also with a blank chip."
- Why: Safety lies in the hardware, and it holds without a program.

### Signs of the best work

- Worst-case timing and memory use were calculated.
- The state at reset and on failure is safe without the firmware.
- Signals were measured, not assumed.
- It ran for days, including through power cuts.

### Strongest sources

- [Interrupt](https://interrupt.memfault.com/blog/): faults in real devices
- [FreeRTOS docs](https://www.freertos.org/Documentation/00-Overview): tasks and interrupts

### If the person brings an idea

Build the riskiest part of the person's device on an off-the-shelf board in a day; draw the rest once it proves itself.

## Automation specialist

**Bills from e-mail are added to a table.**

- Weak: "When an e-mail arrives, add a row."
- Strong: "Key: seller + bill number; if it already exists, skip. Tested over three months: 214 e-mails, 198 correct, 9 without a bill number go to the sheet for manual entry and a message to Ola, 7 were adverts. Second run: 0 new entries. Saves 3 h a month, built in 4."
- Why: Duplicates, edge cases and benefit were considered and tested.

**Sending reminders.**

- Weak: "Every day, send a reminder to all who have not paid."
- Strong: "On the first day, only a list for you: 31 names. You cross out 4. At most 2 e-mails to one person in 14 days, none on Sunday; it stops if more than 50 are sent in one day. Off switch: one tick in cell B1."
- Why: A person reviews it first, so a mistake cannot grow out of hand.

### Signs of the best work

- A second run changes nothing.
- Unusual input is escalated to a person.
- Sending and deleting are previewed as a list first.
- There is a known way to switch it off.

### Strongest sources

- [n8n docs](https://docs.n8n.io/): errors and repeating
- [Apps Script](https://developers.google.com/apps-script): limits and samples

### If the person brings an idea

Perform the person's process manually once alongside them, remove the steps nobody needs, and automate what remains.

## Game developer

**A jump.**

- Weak: "Jump height 2 m, gravity 9.8."
- Strong: "Rises in 0.35 s, falls in 0.25 s: the fall is faster than the rise. Input buffered 0.1 s before landing or after leaving the edge still registers. A short press gives a low jump. Dust, sound, and squash for 3 frames. Eight playtesters: falls attributed to the game's fault dropped from 11 to 2."
- Why: Feel comes from numbers that forgive mistakes, and playtesters confirm it.

**The idea "a game about a lighthouse".**

- Weak: "Open world, crafting, fishing, 40 quests."
- Strong: "One core action: turning the beam. Ships find their way by the light, and something else draws closer. Grey-box prototype in 3 days: three of five testers asked to play again. Closest comparisons: Dredge (fear at sea), Return of the Obra Dinn (one tool, carried through). This concept has what neither has: light that both helps and attracts."
- Why: The idea became one core action with a tension built in, and was tested before full art production.

### Signs of the best work

- The core action is enjoyable with grey placeholder shapes.
- Playtesters understood it without words.
- Frame rate is stable on a low-end computer.
- One element is unlike any closely related game.

### Strongest sources

- [GDC Vault](https://gdcvault.com/free): makers on their work
- [Game Developer](https://www.gamedeveloper.com/): accounts after release

### If the person brings an idea

Play the three closest games to this concept, note what the player does every ten seconds in each, and identify the mechanic that only this game has.
