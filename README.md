# Day600

Native (Expo/React Native) rebuild of Day600, a tracker for Apple Watch
Fitness Competitions. See [`CLAUDE.md`](./CLAUDE.md) for the full product
spec, design tokens, and scoring logic — this README only covers running the
project.

## Why a custom dev client (not Expo Go)

Phase 2 of this app reads `HKActivitySummary` via a HealthKit config plugin.
Config plugins with native modules don't run inside Expo Go, so this project
is set up for a custom development build from the start via
[`expo-dev-client`](https://docs.expo.dev/develop/development-builds/introduction/).

## Setup

```sh
npm install
```

### First-time EAS setup (one-time, per developer)

```sh
npx eas login      # requires an Expo account
npx eas init        # links this project to an EAS project
```

### Build a development client

```sh
npx eas build --profile development --platform ios
```

Install the resulting build on your device/simulator, then start the bundler:

```sh
npm start            # expo start --dev-client
```

## Scripts

- `npm start` — start Metro for the dev client (`expo start --dev-client`)
- `npm run ios` / `npm run android` — start with the platform pre-selected
- `npm run web` — run in a browser
- `npm run lint` — `expo lint`
