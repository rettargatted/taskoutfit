# Frontend developer: methods

## Speed of a page
<!-- words: slow, speed, performance, core web vitals, lcp, inp, cls, медленн, тормоз, скорост, быстре -->
Measure on a phone profile before touching code; note LCP, INP, CLS. Fix in this order: largest image or font on the first screen, blocking scripts, long tasks over 50 ms, layout shifts from media without size. One change, one new measurement. Goal: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Report before and after.

## Component from a design
<!-- words: component, button, modal, dropdown, figma, компонент, кнопк, модал, меню -->
List the states first: empty, loading, error, long text, disabled, focus. Take sizes and colours from the project's variables. Use the native element before a custom one. Keyboard: Tab reaches it, Escape closes it, focus returns. Check at 320 px and at 200% zoom.

## Form
<!-- words: form, validation, input, форм, поле, валидац -->
One label per field, right input type and autocomplete. Check on leaving the field, not on each letter; the error stands by the field and says how to fix it. Keep what was typed after a failure. Block a double submit. Test: empty, too long, pasted, slow network, server refusal.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. The framework, components and styles are already there; use them.
2. States: empty, loading, error, long text, many items, no permission.
3. First choose a direction using the design rules. (only if appearance matters and no direction is given)
4. Correct HTML element, keyboard, focus, label; then the visual styling.
5. Open it: phone width, wide screen, 200% zoom, clean console. Stop: if it hasn't been opened, don't call it done.
6. Measure, fix the largest image or script first, measure again. (only if slow)

Compare with: the page in a browser, keyboard, measured load.

Usual mistakes: A div acting as a button; Looks great with three words, breaks with thirty; State stored twice and drifting out of sync.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The task can be completed by keyboard at phone width with no errors in the console; Empty, loading, and error states and long text were checked; The whole task was completed using only the keyboard; It was opened at phone width with no console errors; The project's existing components and styles are reused. A step not carried out is named, not called checked.
