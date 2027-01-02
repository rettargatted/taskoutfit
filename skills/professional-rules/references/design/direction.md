# Choosing a direction

Read before drawing anything people will look at: a site, a page, slides, a poster, a picture. Think silently.

## 1. What is it for
Name: who looks, in what mood, on what screen; the one thing they should do or feel; the one real thing this client has that a competitor does not. A tool used every day needs comfort first: take sections 1, 4 and 5 and keep the rest quiet. If the person has a brand, a sample or an existing project, that decides the look; do not replace it. If they brought an idea, it is the idea: study the best done with it anywhere and make theirs clearer, bolder and richer; sections 3 and 4 then serve that idea and the rule about dropping the first idea does not apply to it.

## 2. What was used before
Printed by `craft.py plan`, or `python3 {here}/history.py last design --not "<project>"`. It must differ from each recent one in at least three of five: layout idea, type character, palette, kind of picture, signature movement. Same project: keep its style.

## 3. Look at fresh work
`node {here}/fresh.mjs <subject> <empty folder>` (about a minute; it starts a browser with an empty profile and needs the network, so ask for permission if the program restricts that; `--list` shows subjects) gives one picture of the strongest recent sites, chosen by awards, juries and age. Look at it. For posters, logos, type and photos use `sources.md`. Take one subject from the client's field and, if it looks tame, one from a distant field. Write down three devices and why each works there: "name as wide as the screen, so the first screen needs no slogan". Take devices, never the code, texts, pictures, logo or the whole combination of one site. No access: say so and go on with the characters below.

## 4. Choose
Write down the first idea and its palette: everyone gets the same ones for this subject, so they are out unless the person asked for them. Then three directions that differ in the idea and the build of the page, not in colour. At least one starts from a device seen in step 3, not from the emblem or colour of the trade. Pick by the client, not by fashion:

| Character | Fits | Carried by |
|---|---|---|
| Clean, product first | one good object, devices | large object, much air, exact light |
| Strict, engineered | tools, data, industry | grid, tables, real interface, small type |
| Warm, hand-made | food, children, local places | drawn marks, uneven shapes, living colour |
| Editorial | fashion, culture, hotels | huge type against small, cropped photos |
| One unforgettable thing | events, music, launches | a single object or move that owns the page |
| Cinematic | places, cars, games | full-screen pictures, slow staged scroll |

Fix it in six lines: **idea** taken from the subject itself, recognised in a second without a caption; **type** (one voice with character plus one quiet, alphabets checked); **colour** (3 to 5 codes with roles, about 60/30/10); **layout** of the first screen and the widest contrast of scale; **pictures**: what is in them and how they are made (`pictures.md`); **movement**: read `{here}/effects.md` now and take its tested code. A page people come to look at gets three layers: a signature tied to scrolling, arrival of a few main things, and an answer to the pointer, from what can be pressed and from the object of the idea itself. A tool or a form reacts only where pressed.

## 5. Marks of a generated page
Each needs a reason from this client, otherwise change it: a centred headline with a line, a button and a small drawing under them; a flat drawing of the building or product in a few shapes; cream background with a serif and terracotta; near black with one acid accent; purple to blue gradient; three equal rounded cards with icons; small capitals above every heading; monospaced captions and numbers 01/02/03 as decoration; one italic or coloured word in the heading; arrow in every button; thin rules everywhere; every block fading up the same way; glass panels; emoji as icons; invented figures, reviews and logos of clients.

## 6. Build
- One dominant thing per screen; three levels of importance, seen with eyes half closed.
- Type scale with a clear step (about 1.25 for text pages, far bolder for posters); large type tight, text 16 px or more with line height near 1.5 and lines of 45 to 75 characters.
- One or two strong vertical lines that everything obeys, and one element that breaks them on purpose.
- Neighbouring sections differ in construction, not only in background: full picture, plain text, dense table, a pause.
- One main action, in the same words everywhere, as a filled button that stays in reach while a long scene scrolls, on a phone too.
- Everything important is there without hover, without movement and on a phone. The first screen, picture included, is complete within a second.

## 7. Look and record
`node {here}/seen.mjs page <page> <empty folder>` (slides: `seen.mjs slides`; outside the sandbox) walks the page on a phone and a desktop: fix what it names, then look at both pictures. Ask: would someone remember it tomorrow, and for what? Is the subject clear with the logo covered? Could the client next door use it unchanged? Fix the weakest thing and look again. Then record it:
`python3 {here}/history.py add design "<project>" "<idea, type, palette, layout, movement in 5 to 12 words>"`

`{here}` is the folder of this file.
