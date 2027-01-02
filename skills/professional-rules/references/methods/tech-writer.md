# Technical writer: methods

## How-to
<!-- words: how-to, guide, tutorial, гайд, инструкц, руководств, туториал -->
One reader, one goal. Conditions first, then numbered steps, one action each, with the expected result. Commands ready to copy. Perform every step on a clean machine exactly as written. End with checking the result and two typical failures.

## API reference
<!-- words: api, reference, endpoint, справочник, документаци, эндпоинт -->
For each call: purpose in one line, address, parameters with type, limits and default, example of request and answer, errors with the way out. Examples are run, not invented. Same order everywhere. Changes that break clients stand at the top of the change list.

## Readme or release notes
<!-- words: readme, release notes, changelog, ридми, релиз, изменени -->
Readme: what it is and for whom, a quick start of up to five commands, an example, where next. Release notes: grouped by what the user gains, what to do on updating, what was fixed. No inner names or numbers without explanation.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Identify who the readers are, what they want to accomplish and what they know; choose the type: tutorial, how-to, reference, explanation.
2. Perform the procedure yourself on a clean system, writing down each step. Stop: if it has not been run, do not state it as true.
3. State the goal, prerequisites, single-action steps, expected results and what to do if they don't appear.
4. Put the warning before the step. (only if danger or loss)
5. Provide examples that run as copied; use names exactly as they appear on screen.
6. Have a newcomer try it; fix the places where they stumble.

Compare with: a clean run, a newcomer.

Usual mistakes: Following the menu order instead of the task; 'Simply' and 'just'; An example from an old version.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; The newcomer gets there without asking for help; Every step was tested on a clean system; Sections are organized by the task the reader wants to accomplish; Warnings appear before the step they apply to; A newcomer completed the procedure. A step not carried out is named, not called checked.
