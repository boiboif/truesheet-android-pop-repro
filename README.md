# TrueSheet on an Android stack return

This Expo example isolates a reported rendering issue where the right side of the screen turns black during the return from Search to Home while TrueSheet reopens. Home and Search use solid backgrounds so both sides of the transition are easy to see.

| Dependency | Version |
| --- | --- |
| Expo | `58.0.26` |
| Expo Router | `58.0.32` |
| React Native | `0.88.1` |
| react-native-screens | `4.30.1` |
| TrueSheet | `4.1.2` |

## Run on Android

With the Android SDK set up, connect an Android device with USB debugging enabled or start an emulator. Run the following from the repository root.

```sh
npm ci --legacy-peer-deps
npm run android -- --variant release
```

## Compare the return transitions

1. Leave **Wait for transitionEnd** off and tap **Open sheet** on Home.
2. With **Details** open, tap **Open search**. Wait for Search to appear.
3. Tap **Back** and watch the right side of the screen during the horizontal return. The moving Search screen and the Home screen behind it should stay visible through the animation, and **Details** should reopen on Home.
4. Dismiss **Details**, turn on **Wait for transitionEnd**, and repeat the same steps. Compare the right side of the transition in both runs.

Home is inside a hidden `NativeTabs` navigator. Search is pushed by the root `Stack`, which uses `ios_from_right`. Home dismisses the sheet when it loses focus and retains the request to show it. With the toggle off, Home remounts the sheet as soon as it regains focus and the prior dismissal has completed. With the toggle on, the remount also waits for the root stack's `transitionEnd` event. In both modes, the new sheet opens through its animated `initialDetentIndex`.
