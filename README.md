# CampusStore (`campusstore-mobile`)

React Native course project built with Expo, TypeScript, and Expo Router.

## Assignment 1 — Static Home Screen

Milestone 1 establishes the Expo Router tab navigation layout under `src/app/` and implements the static **Home** screen with a grounded campus palette:

- **Expo Router Tabs Structure**: `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`, `src/app/(tabs)/index.tsx`, and a minimal `src/app/(tabs)/explore.tsx` placeholder for upcoming milestones.
- **Safe Area & Header**: Uses `SafeAreaView` from `react-native-safe-area-context` (`edges={['top']}`) so the `CampusStore` header, tagline (`Ready for your next class`), `OPEN` badge (`flexDirection: 'row'`), and location (`North Block · Main Campus`) stay clear of the status bar and notch.
- **Uncontrolled Search Input**: Includes a `TextInput` with placeholder `"Search notebooks, snacks, study gear..."` without state wiring yet.
- **Scrollable Body**: Uses a `ScrollView` with the `"Shop by Category"` heading, introductory copy, and North Block pickup details.
- **Shared Theme Palette**: Defined in `src/constants/theme.ts` (`#F7F6F2` background, `#FFFFFF` surfaces, `#1E293B` ink, `#64748B` secondary text, `#1B4332` forest green accent).

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   └── (tabs)/
│       ├── _layout.tsx
│       ├── index.tsx
│       └── explore.tsx
└── constants/
    └── theme.ts
```

## Run with Expo

1. Install dependencies (if cloning fresh):

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

3. Open the app on your device or simulator:
   - Press `a` to open on Android Emulator
   - Press `i` to open on iOS Simulator (macOS)
   - Scan the QR code with **Expo Go** on a physical phone
   - Press `w` to preview in a web browser

4. Verify TypeScript types and ESLint rules:

   ```bash
   npx tsc --noEmit
   npm run lint
   ```
