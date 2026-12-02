# CampusStore (`campusstore-mobile`)

React Native course project built with Expo, TypeScript, and Expo Router.

## Assignment 1 — Static Home Screen

Milestone 1 establishes the Expo Router tab navigation layout under `src/app/` and implements the static **Home** screen with a grounded campus palette:

- **Expo Router Tabs Structure**: `src/app/_layout.tsx`, `src/app/(tabs)/_layout.tsx`, `src/app/(tabs)/index.tsx`, and a minimal `src/app/(tabs)/explore.tsx` placeholder for upcoming milestones.
- **Safe Area & Header**: Uses `SafeAreaView` from `react-native-safe-area-context` (`edges={['top']}`) so the `CampusStore` header, tagline (`Ready for your next class`), `OPEN` badge (`flexDirection: 'row'`), and location (`North Block · Main Campus`) stay clear of the status bar and notch.
- **Uncontrolled Search Input**: Includes a `TextInput` with placeholder `"Search notebooks, snacks, study gear..."` without state wiring yet.
- **Scrollable Body**: Uses a `ScrollView` with the `"Shop by Category"` heading, introductory copy, and North Block pickup details.
- **Shared Theme Palette**: Defined in `src/constants/theme.ts` (`#F7F6F2` background, `#FFFFFF` surfaces, `#1E293B` ink, `#64748B` secondary text, `#1B4332` forest green accent).

## Assignment 2 — Interactive Home + Data-Driven Categories

Milestone 2 extends the Home screen in place with local state and reusable typed components:

- **Controlled Search State**: Wires `searchQuery` with `useState('')` on the search `TextInput`, conditionally shows a `Clear` `Pressable` when non-empty, and renders a live `Searching for: ...` preview line below the box without filtering categories.
- **Typed Category Data**: Defines `Category` (`id`, `name`, `image`) and 4 campus categories (`Stationery`, `Snacks & Drinks`, `Study Gear`, `Room Essentials`) in `src/data/categories.ts`.
- **Reusable CategoryCard**: Added `src/components/CategoryCard.tsx` using accessible `Pressable`, `Image` with a neutral background fallback, and clean card typography.
- **2-Column Flexbox Grid + Alerts**: Renders `categories.map(...)` under `"Shop by Category"` in a wrapped 2-column row layout and triggers `Alert.alert` with the tapped category name.

## Assignment 3 — Category Navigation

Milestone 3 replaces the category alert placeholder with Expo Router dynamic stack navigation:

- **Root Stack + Tabs Architecture**: Configured `src/app/_layout.tsx` with `anchor: '(tabs)'`, `(tabs)` (`headerShown: false`), and pushed `category/[id]` screens showing a native header and back button, while preserving `Home` and `Explore` tabs in `src/app/(tabs)/_layout.tsx`.
- **Typed Navigation from Home**: Replaced `Alert.alert` in `src/app/(tabs)/index.tsx` with `useRouter()` and `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- **Dynamic Category Route**: Added `src/app/category/[id].tsx` reading `useLocalSearchParams<{ id?: string }>()`, looking up the matching entry with `categories.find(...)`, setting `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`, and rendering either the `"Products coming next"` placeholder or a `"Category not found"` fallback with a `"Back to Home"` `Pressable`.

## Assignment 4 — Product Data & Reusable ProductCard

Milestone 4 populates dynamic category screens with filtered campus products and an interactive `ADD` placeholder alert:

- **Typed Product Catalog**: Added `Product` (`id`, `categoryId`, `name`, `price` as `number`, `quantity`, `image`) and 12 campus products (3 per category) in `src/data/products.ts`.
- **Reusable ProductCard**: Added `src/components/ProductCard.tsx` displaying a fallback-backed `Image`, 2-line clamped `name`, pack `quantity`, `₹`-formatted price, and an accessible `ADD` `Pressable` invoking `onAdd(product)`.
- **Filtered Product Listing**: Updated `src/app/category/[id].tsx` to filter `products` by `categoryId === id`, render items inside a `ScrollView` with `.map()` using `product.id` keys, and trigger a product-specific `"Cart Coming Soon"` `Alert.alert` when `ADD` is tapped.

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── category/
│       └── [id].tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
├── constants/
│   └── theme.ts
└── data/
    ├── categories.ts
    └── products.ts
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
