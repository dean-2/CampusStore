# Assignment 2 Deliverable Guide — CampusStore

## 1. Screenshots to Capture

Save both screenshots in the `screenshots/` folder at the root of the repository before committing and tagging `assignment-2`.

| Filename | Simulator / Phone State | Required Visible Elements |
| :--- | :--- | :--- |
| `screenshots/a2-home-search-grid.png` | Portrait mode on **Home** tab at the top scroll position (`y = 0`). Type a query such as `notebook` into the search bar, then dismiss the keyboard so the full grid and tab bar remain unobscured. | 1. Assignment 1 header (`CampusStore`, `Ready for your next class`, `OPEN` badge, `North Block · Main Campus`) intact inside `SafeAreaView`.<br>2. Controlled search `TextInput` showing `notebook` alongside the conditional **Clear** button.<br>3. Live preview line directly below the search box reading `Searching for: notebook`.<br>4. `"Shop by Category"` section showing all 4 categories (`Stationery`, `Snacks & Drinks`, `Study Gear`, `Room Essentials`) in a 2-column Flexbox grid with images loaded (unfiltered).<br>5. Bottom tab bar with **Home** and **Explore**. |
| `screenshots/a2-category-alert.png` | Portrait mode on **Home** tab with the search box cleared (or active) and one category card tapped so the native alert popup is currently open on screen. | 1. Native `Alert.alert` modal visible over the Home screen.<br>2. Alert title displaying the exact tapped category name (e.g., `Stationery` or `Snacks & Drinks`), along with the message body and **OK** action button.<br>3. 2-column category grid clearly visible behind the modal overlay. |

---

## 2. Demo Script (46 Seconds)

Record in portrait mode on your phone or simulator starting on the **Home** tab with the search box empty.

| Timestamp | Screen Action | Voiceover |
| :--- | :--- | :--- |
| `0:00 – 0:08` | Show the **Home** screen at rest with the header, empty search input, and 2-column category grid loaded. | "Hey, this is Assignment 2 for CampusStore. I extended our Assignment 1 Home screen in place while keeping the same header, safe area, and warm campus palette." |
| `0:08 – 0:18` | Tap the search input, type `notebooks`, and pause briefly so the `Clear` button and preview line are clearly visible. | "First, the search bar is now controlled with `useState`. As I type `notebooks`, the `Clear` button appears inside the box and this `Searching for: notebooks` preview renders right below it—without filtering the categories yet." |
| `0:18 – 0:26` | Tap the **Clear** button and dismiss the keyboard so the full screen is clean again. | "When I hit Clear, `searchQuery` resets to an empty string, so both the Clear button and the preview line disappear cleanly via conditional rendering." |
| `0:26 – 0:35` | Gesture across the 4 category cards (`Stationery`, `Snacks & Drinks`, `Study Gear`, `Room Essentials`) under `"Shop by Category"`. | "Under Shop by Category, I'm mapping our typed `categories` array from `src/data/categories.ts` into a reusable `CategoryCard` component inside a wrapped 2-column Flexbox row." |
| `0:35 – 0:46` | Tap **Stationery** to open its `Alert`, tap **OK** to close it, then tap **Study Gear** to show the second distinct `Alert` and tap **OK**. | "Each card uses an accessible `Pressable` with an `onPress` callback. Tapping Stationery opens an `Alert` with its name, and tapping Study Gear brings up its own Alert—ready to wire up screen navigation in the next milestone." |

---

## 3. Git Submission Commands

Run these commands from the repository root after saving your screenshots into `screenshots/`:

```bash
# 1. Confirm you are on main and check changed files
git status

# 2. Stage all Assignment 2 changes and screenshots
git add .

# 3. Commit Assignment 2
git commit -m "Complete Assignment 2: controlled search and category card grid"

# 4. Create the assignment-2 tag
git tag -a assignment-2 -m "Assignment 2: Interactive Home and Data-Driven Categories"

# 5. Push main and the assignment-2 tag
git push origin main
git push origin assignment-2
```
