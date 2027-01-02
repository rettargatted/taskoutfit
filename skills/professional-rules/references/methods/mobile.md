# Mobile developer: methods

## New screen
<!-- words: screen, navigation, экран, навигац, swiftui, compose, flutter -->
Name the one job of the screen. Draw all states: first run, empty, loading, offline, error. Follow the platform's own navigation and touch sizes (44 pt, 48 dp). Check the large system font, dark mode, a small phone, rotation, return from the background.

## Release to a store
<!-- words: store, release, review, publish, testflight, эпстор, стор, релиз, публикац, модерац -->
Check the store's current rules on the day. Prepare: version and build number, privacy answers that match real data use, reasons for each permission, screenshots, a test account for the reviewer, account deletion if there is sign-up. Release in stages and watch crashes before the full share.

## Crash
<!-- words: crash, freeze, вылет, краш, завис, падает -->
Take the symbolicated trace, version, device, system. Reproduce on that system. Look first at work on the main thread, a screen already closed, missing permission, lost network. Fix the cause, add a test, compare the crash-free share after release.

## Order of work

A small job needs only the steps with "Stop", the mistakes and the signs of readiness. The person's own idea is developed, not replaced.

1. Platform, minimum version, platform guidelines for this case.
2. What happens offline, in the background, on rotation, after the system kills the app.
3. Requested at the point of need, with a reason; behavior after a denial. (only if a permission)
4. Update from the old version tested with real old data. Stop: on data loss, no release. (only if data change)
5. Run on a small old phone: startup, memory, battery, large text.
6. Store rules, data disclosure form, staged rollout. (only if release)

Compare with: a real device, store rules.

Usual mistakes: Tested only in the simulator; Purchase lost if the network drops; Secret key embedded in the app.

Ready when: the answer holds a usable result, and what is missing is named beside it and does not replace it; It survives a tunnel, a phone call and a restart without losing user input; Offline operation tested, including during a call and after the app is killed; Update from the old version keeps data; Tested on a small, older phone with a large font size; App store guidelines are met. A step not carried out is named, not called checked.
