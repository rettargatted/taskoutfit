# Movement and effects

Ready and tested: `effects/effects.css` and `effects/effects.js` (no libraries, 15 KB together); `effects/demo.html` shows each one. Copy the needed parts into the project and restyle them; do not link to this folder. Movement explains the idea of the page. Without that it is decoration and goes.

## How much
One signature movement per page, the one written into the direction. Beside it: quiet arrival of a few main things, reaction of buttons and links. Three loud effects are weaker than one. Shops, forms, documents, tools: reactions only.

On a page people come to look at, the object of the idea answers the mouse, not only the buttons: clay gives way under the cursor, a lamp lights what it points at, a page lifts its corner. Write that answer yourself when the idea has one; otherwise `data-drift`. `seen.mjs page` measures whether anything answers.

| Want | Use | Notes |
|---|---|---|
| Heading arrives from behind a line | `data-words` | one or two headings, not all |
| Pictures open, blocks arrive | `data-fx="wipe / rise / grow / fade"`, `data-fx-group` | different kinds by meaning; part of the page simply stands there |
| A window opens into a full screen, layers change while the screen stands | `data-scene`, `.stage`, `--p`, `--from/--to` | 2 to 3 screens long, at most two scenes a page |
| Gallery travels sideways | `.fx-strip` inside a scene | on a phone a normal swiped strip is often better |
| Sentence lights up while read | `data-read` | one sentence of up to 30 words |
| Depth of a photo, reading progress | `.fx-depth`, `.fx-progress` | pure CSS; stands still in old browsers |
| Button drawn to the pointer, label that rolls | `data-magnet`, `.fx-roll`, `.fx-press` | main button only |
| The whole scene listens to the mouse: near things shift more than far ones | `data-drift`, `--depth` | first choice for a first screen with one object in front of type; 2 to 4 layers, shift up to 40 px |
| A window into a second picture: raw and baked, before and after, outside and inside | `data-lens`, `.over` | only when the second picture tells the story; works with a finger |
| Card turns, light follows the pointer | `data-tilt`, `data-spot` | for one object or a dark surface, not for every card |
| Picture follows the pointer over a list | `data-peek`, `data-img` | 4 to 10 rows; give the picture another place on touch |
| Running line | `.fx-run` | has a pause button; translate its name with `data-pause`, `data-play` |
| Joined pages | `@view-transition`, equal `view-transition-name` | same site only; elsewhere a normal transition |

Scene with several phases, one timeline: photo slowly settles (0 to .3), a slit opens into a colour field (.2 to .5), pictures grow one by one (.45 to .75), a sentence holds still (.75 to .88), the field parts and shows the next section (.88 to 1). Each layer is simple; overlap and the pause make it good.

## Timing
- Entering and leaving: fast start, soft end (`--out`). Crossing the screen: `--both`. Linear only for what follows the scroll or runs forever. Default `ease` looks unfinished.
- Press 100 to 180 ms, menus and hints 150 to 250, panels 250 to 400, arrival of large things 700 to 1100. Leaving is quicker than entering. Steps in a group 40 to 80 ms, no longer than half a second in all.
- Start near the final size (.93 or more), grow from where it was called. A thing the person can interrupt uses a transition, not keyframes.
- No movement on what is done dozens of times a day or from the keyboard.

## Rules that keep it good
- Move only `transform`, `opacity`, small `clip-path`; animated blur, shadows, sizes and large filters slow phones. Never `transition: all`.
- Scrolling keeps its speed and direction. In user tests pages that took over the scroll confused people, so a scene is short, goes both ways and shows at once that something is happening.
- The first heading and main button are visible at once; no loading screen for its own sake.
- Everything reachable by touch and keyboard; hover only adds. With reduced motion things stay in place. Anything that moves by itself over five seconds can be paused. No flashing above three times a second.
- Sound only after a press.

## Libraries
Plain CSS and the files here are enough for most pages. GSAP with ScrollTrigger: long scenes with many layers, text and shape morphing (free for commercial sites since 2025; not for building a visual editor that competes with Webflow). Inside ScrollTrigger callbacks set values directly, do not start a new tween every frame. Lenis: only with a strong reason, tied to the same clock. Three.js: when the object itself must be turned, see the 3D rules. Motion: in React. Scroll-driven CSS works in Chrome and Edge 115+, Safari 26+, Firefox 159+ (web.dev, October 2026); keep it inside `@supports`.

## Check
| What | How |
|---|---|
| Any place is complete | stop the scroll at random: nothing half empty |
| Phone, errors, main button, pointer | `node seen.mjs page <page> <folder>`, then look at both pictures |
| Calm mode | reduced motion on: all content present |
| Without the script | block it: text appears |
| Speed | scroll with a slowed processor: no visible stutter |
| Worth | switch the signature off: if nobody misses it, remove it |

Sources: web.dev and MDN (scroll-driven animations, view transitions), Nielsen Norman Group on scroll takeover, Emil Kowalski on interface movement, Vercel interface guidelines, WCAG 2.2 (2.2.2, 2.3.1), gsap.com licence. Scene phases: after a Codegrid lesson, own code.
