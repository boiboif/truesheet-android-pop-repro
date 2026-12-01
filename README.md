# Android stack return with SurfaceView and TrueSheet

This Expo app reproduces a dark strip on the right side of the screen while returning from Search to Home. Home is blue, Search is yellow, and the optional Android `SurfaceView` draws three stripes over Home. The two switches control the native surface and the timing of sheet restoration.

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

On Windows, if Ninja fails to create the generated Codegen directories, run `npx expo prebuild --platform android` and add `arguments "-DCMAKE_OBJECT_PATH_MAX=240"` to the `externalNativeBuild { cmake { ... } }` block inside `defaultConfig` in the generated `android/app/build.gradle`.

## Compare the return transitions

1. Turn on **SurfaceView**, leave **Wait for transitionEnd** off, and tap **Open sheet** on Home.
2. With **Details** open, tap **Open search**. Wait for the search field to receive focus.
3. Press Android Back. If the first Back dismisses the input, press Back again to pop Search. Repeat a few times and watch the right side while Home slides in.
4. Turn on **Wait for transitionEnd** and repeat. For the no-sheet control, relaunch the app, turn on **SurfaceView**, then go to Search without opening **Details**.

Home is inside a hidden `NativeTabs` navigator. Search is pushed by the root `Stack`, which uses `ios_from_right`. Home dismisses the sheet when it loses focus and retains the request to show it. With the toggle off, Home remounts the sheet as soon as it regains focus and the prior dismissal has completed. With the toggle on, the remount also waits for the root stack's `transitionEnd` event. In both modes, the new sheet opens through its animated `initialDetentIndex`.

## Recorded results

![Side-by-side return with transitionEnd waiting off and on](media/transition-end-comparison.gif)

[Keyframes](media/transition-end-keyframes.png) · [No-sheet screenshot](media/surface-without-sheet.png)

Android 15 emulator, API 35, x86_64, 540 × 960, with window, transition, and animator scales at `0.5×`. Recorded with a release APK and the versions above.

| SurfaceView | Details | Wait for `transitionEnd` | Returns with a dark gap |
| --- | --- | --- | --- |
| On | Opened | Off | 1 of 3 |
| On | Opened | On | 3 of 3 |
| On | Never opened | Off | 3 of 3 |
| Off | Opened | Off | 0 of 3 |
| Off | Opened | On | 0 of 3 |

Watch around **0:08.3** with [waiting off](media/surface-immediate.mp4), **0:05.2** with [waiting on](media/surface-transition-end.mp4), and **0:03.8** in the [no-sheet control](media/surface-without-sheet.mp4).

The failing immediate return briefly turns dark gray, then leaves a gray strip while Home slides in. With waiting enabled and in the no-sheet control, a black region appears below the Search field and narrows on the right as Home slides in. Waiting for `transitionEnd` keeps Details offscreen during the pop. These samples show a rendering gap without presenting TrueSheet. They do not establish the native cause of the original report.
