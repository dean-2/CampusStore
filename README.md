# CampusStore (`campusstore-mobile`)

CampusStore is a React Native mobile storefront built across five milestones with **Expo**, **TypeScript**, and **Expo Router**. Students can preview search queries, browse four campus essentials categories from North Block, navigate to dynamic category screens rendered with a two-column `FlatList`, and handle empty or invalid category routes cleanly.

## Run with Expo

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the Expo development server:

   ```bash
   npx expo start
   ```

   - Press `a` for Android Emulator, `i` for iOS Simulator (macOS), `w` for Web, or scan the QR code in **Expo Go**.
   - If running on a physical phone over Wi-Fi/hotspot and a tunnel stalls, bind Metro to your LAN IP (`$env:REACT_NATIVE_PACKAGER_HOSTNAME="<YOUR-IP>"; npx expo start`) or use USB (`adb reverse tcp:8081 tcp:8081` + `npx expo start --localhost`).

3. Verify TypeScript and ESLint:

   ```bash
   npx tsc --noEmit
   npm run lint
   ```

## Navigation Flow

```text
RootLayout (<Stack>, anchor: "(tabs)")
│
├── (tabs)/_layout.tsx (<Tabs>, headerShown: false)
│   ├── index.tsx ("Home" tab)
│   │   ├── SafeAreaView + CampusStore Header + OPEN badge + North Block location
│   │   ├── Controlled TextInput search bar + Clear button + live preview
│   │   ├── 2-column CategoryCard grid (categories.map)
│   │   │      └── tap CategoryCard ──▶ router.push("/category/[id]")
│   │   └── Store Hours & North Block Pickup info
│   └── explore.tsx ("Explore" tab placeholder)
│
└── category/[id].tsx (pushed onto Root Stack with native back button)
    ├── Invalid id (category === undefined)
    │   └── Header: "Category" · "Category not found" card + Back to Home
    └── Valid category
        └── Header: category.name · Two-column FlatList (numColumns={2})
            ├── ListHeaderComponent: category banner + item count
            ├── ProductCard items (Image, 2-line name, quantity, ₹price, ADD -> Alert)
            └── ListEmptyComponent: "No products in <Category> yet"
```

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

## TypeScript Data Models

Defined in `src/data/categories.ts` and `src/data/products.ts`:

```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number; // Stored numerically; formatted with ₹ in ProductCard
  quantity: string;
  image: string;
};
```

## Manual Test Scenarios

| Scenario | How to Verify | Expected Result |
| :--- | :--- | :--- |
| **Controlled Search & Clear** | Type `"notebooks"` into the Home search input, then tap **Clear**. | **Clear** appears only while `searchQuery.length > 0`; `"Searching for: notebooks"` updates live below the input without filtering the 4 category cards; tapping **Clear** resets both. |
| **Tab Navigation** | Tap **Explore** in the bottom tab bar, then tap **Home**. | Switches smoothly between tabs with `#1B4332` active tint and preserved Home state. |
| **Two-Column Category Grid** | Tap **Stationery** or **Study Gear** from Home. | Pushes `/category/[id]` with the category name in the Stack header, `ListHeaderComponent` showing item count (`3 items available · North Block`), and 2-column `FlatList` cards where the odd 3rd card stays half-width in the left column. |
| **Product `ADD` Alert** | Tap **ADD** on any `ProductCard` (e.g., *Classmate Spiral Notebook*). | Displays `Alert.alert('Cart Coming Soon', 'Classmate Spiral Notebook — cart functionality will be added in a future release.')`. |
| **Valid Empty Category (`ListEmptyComponent`)** | Temporarily filter `categoryProducts` to `[]` in `src/app/category/[id].tsx` (`const categoryProducts: Product[] = [];`), open any category, then revert. | Stack header still shows the valid category name; `ListHeaderComponent` shows `0 items available · North Block`; `ListEmptyComponent` renders `"No products in <Category> yet"` (distinct from `"Category not found"`). |
| **Invalid Route (`/category/999`)** | Open `exp://<HOST>:8081/--/category/999` in Expo Go (or `/category/999` on Web). | Stack header falls back to `"Category"`; renders `"Category not found"` with `"999"` and a working **Back to Home** button plus header back arrow. |

## Milestone Screenshots

### Milestone 1 — Static Home Screen
| Top View | Scrolled View |
| :---: | :---: |
| ![Assignment 1 Top](docs/assignment-1/assignment-1.1.jpg.jpeg) | ![Assignment 1 Scrolled](docs/assignment-1/assignment-1.2.jpg.jpeg) |

### Milestone 2 — Interactive Search & Category Grid
| Search Active & Grid | Category Alert |
| :---: | :---: |
| ![Assignment 2 Search and Grid](docs/assignment-2/assignment-2.1.jpg) | ![Assignment 2 Alert](docs/assignment-2/assignment-2.2.jpg) |

### Milestone 3 — Dynamic Category Navigation
| Dynamic Category Screen | Invalid Route (`/category/999`) |
| :---: | :---: |
| ![Assignment 3 Category Detail](docs/assignment-3/assignment-3.1.jpg.jpeg) | ![Assignment 3 Not Found](docs/assignment-3/assignment-3.2.jpg.jpeg) |

### Milestone 4 — Filtered Product Catalog
| Category Product Listing | Product `ADD` Alert |
| :---: | :---: |
| ![Assignment 4 Product List](docs/assignment-4/assignment-4.1.jpg.jpeg) | ![Assignment 4 Add Alert](docs/assignment-4/assignment-4.2.jpg.jpeg) |

### Milestone 5 — Two-Column `FlatList` & Empty State
| Two-Column `FlatList` Grid | Valid Empty Category (`ListEmptyComponent`) |
| :---: | :---: |
| ![Assignment 5 FlatList Grid](docs/assignment-5/assignment-5.1.jpg.jpeg) | ![Assignment 5 Empty Category](docs/assignment-5/assignment-5.2.jpg.jpeg) |
