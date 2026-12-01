# Android stack return with SurfaceView and TrueSheet

This Expo app reproduces a dark strip on the right side of the screen while returning from Search to Home. Home is blue, Search is yellow, and the optional Android `SurfaceView` draws three stripes over Home. The two switches control the native surface and the timing of sheet restoration.

| Dependency | Version |
| --- | --- |
| Expo | `58.0.26` |
| Expo Router | `58.0.32` |
| React Native | `0.88.1` |
| react-native-screens | `4.30.1` |
| TrueSheet | `4.1.2` on `main`, `3.11.18` on [`truesheet-v3-comparison`](https://github.com/boiboif/truesheet-android-pop-repro/tree/truesheet-v3-comparison) |

## Run on Android

With the Android SDK set up, connect an Android device with USB debugging enabled or start an emulator. Run the following from the repository root.

```sh
npm ci --legacy-peer-deps
npm run android -- --variant release
```

On Windows, if Ninja fails to create the generated Codegen directories, run `npx expo prebuild --platform android` and add `arguments "-DCMAKE_OBJECT_PATH_MAX=240"` to the `externalNativeBuild { cmake { ... } }` block inside `defaultConfig` in the generated `android/app/build.gradle`.

## Compare the return transitions

1. Turn on **SurfaceView**, leave **Wait for transitionEnd** off, and tap **Open sheet** on Home.
2. With **Details** open, tap **Open search**. Wait for the search field to receive focus.
3. Press Android Back. If the first Back dismisses the input, press Back again to pop Search. Repeat a few times and watch the right side while Home slides in.
4. Turn on **Wait for transitionEnd** and repeat. For the no-sheet control, relaunch the app, turn on **SurfaceView**, then go to Search without opening **Details**.

Home is inside a hidden `NativeTabs` navigator. Search is pushed by the root `Stack`, which uses `ios_from_right`. Home dismisses the sheet when it loses focus and retains the request to show it. With the toggle off, Home remounts the sheet as soon as it regains focus and the prior dismissal has completed. With the toggle on, the remount also waits for the root stack's `transitionEnd` event. In both modes, the new sheet opens through its animated `initialDetentIndex`.

## Recorded results

![TrueSheet 3.11.18 and 4.1.2 on their second recorded return with SurfaceView on and waiting off](media/truesheet-v3-v4.gif)

[Version keyframes](media/truesheet-v3-v4-keyframes.png) · [v4 waiting comparison](media/transition-end-comparison.gif) · [No-sheet screenshot](media/surface-without-sheet.png)

Both release APKs ran on the same Android 15 emulator, API 35, x86_64, 540 × 960, with window, transition, and animator scales at `0.5×`. The two builds differ only in the TrueSheet dependency and its lockfile entry.

| SurfaceView | Details | Wait for `transitionEnd` | Dark gap in 3.11.18 | Dark gap in 4.1.2 |
| --- | --- | --- | --- | --- |
| On | Opened | Off | 0/3 | 1/3 |
| On | Opened | On | 3/3 | 3/3 |
| On | Never opened | Off | 3/3 | 3/3 |
| Off | Opened | Off | 1/3 | 0/3 |
| Off | Opened | On | 0/3 | 0/3 |

| Recorded condition | TrueSheet 3.11.18 | TrueSheet 4.1.2 |
| --- | --- | --- |
| Surface on, resume on focus | [MP4](media/v3-surface-immediate.mp4) | [MP4](media/surface-immediate.mp4) |
| Surface on, wait for transitionEnd | [MP4](media/v3-surface-transition-end.mp4) | [MP4](media/surface-transition-end.mp4) |
| Surface on, never open the sheet | [MP4](media/v3-surface-without-sheet.mp4) | [MP4](media/surface-without-sheet.mp4) |
| Surface off, resume on focus | [MP4](media/v3-without-surface-immediate.mp4) | [MP4](media/v4-without-surface-immediate.mp4) |

The failing immediate returns briefly turn dark gray, then leave a gray strip while Home slides in. See 0:08.3 in the v4 SurfaceView-on recording and 0:07.8 in the v3 SurfaceView-off recording. With SurfaceView enabled and either waiting enabled or the sheet never opened, both versions show a black region below the Search field that narrows on the right as Home slides in. Waiting for `transitionEnd` keeps Details offscreen during the pop. The native cause of the gray flash is still open.
