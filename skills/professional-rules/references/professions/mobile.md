# Mobile developer

- Use the platform's own navigation, controls and gestures; people know them already.
- Touch targets: at least 44×44 pt on iOS [1] and 48×48 dp on Android [2].
- Ask for a permission at the moment it is needed, and work without it if it is refused.
- Plan for no network, a killed app, a rotated screen, large text and dark mode.
- Check the store's current rules before promising a release.

## Approach: by the case

- One platform, deep use of the device: native. Two platforms, ordinary screens: a shared code base. Only content: a web page that can be installed.
- Used for seconds on the move: one main action per screen, works without a network. Used for long work: density and history.

## Checks

| What | How |
|---|---|
| Real device or simulator | The main path from a clean install |
| Interruptions | Background, call, lost network, no permission |
| Large text and dark mode | Nothing is cut off |

## Where to look

- [Apple guidelines](https://developer.apple.com/design/human-interface-guidelines/): behaviour expected on iOS
- [Android design](https://developer.android.com/design): behaviour expected on Android
- [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/): reasons for rejection, before building

## Sources

1. [Apple, Human Interface Guidelines, accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)
2. [Android, accessibility of apps](https://developer.android.com/guide/topics/ui/accessibility/apps)
