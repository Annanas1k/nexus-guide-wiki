# 🏆 League of Legends WIKI - University project 

An advanced web platform developed for exploring the League of Legends ecosystem, using real-time data from the Data Dragon API. The project focuses on performance, scalability, and an immersive user experience (UX), faithful to the Riot Games visual style.

---

## Run locally

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The application uses the Next.js App Router in `src/app`. For a local production check, run `npm run build` and then `npm start`.

---

## 📸 Visual Presentation (Screenshots)

### ⚔️ Champion Universe
*Complex filtering and visualization system for champion data.*
| Champion Gallery | Details & Lore |
| :---: | :---: |
| ![Champions Screenshot](./screenshots/image-2.png) | ![Champion Details Screenshot](./screenshots/image-3.png) |
| *Adaptive Tailwind grid with LoL card proportions.* | *Dynamic Rendering: Skills, Skins, and Stats.* |

| Champion Abilities | Champion Skins |
| :---: | :---: |
| ![Champions Abilies](./screenshots/image-6.png) | ![Champion Skins](/screenshots/image-7.png) |
| *Dynamic Rendering: Abilities.* | *Dynamic Rendering: Skins.* |


### 🛠️ Gear & Strategy (Item Shop)
*The most complex section, including recipe trees and URL synchronization.*
| Item Shop | Recipe Tree and Popover |
| :---: | :---: |
| ![Item Screenshot](./screenshots/image-4.png) | ![Recipe Tree Screenshot](./screenshots/image-5.png) |
| *Advanced Filtering: useSearchParams & Accordion.* | *SVG Render: foreignObject for build-tree.* |

### 💎 Runes
*Complex Section, including all Runes tree.*
| Runes Page | Runes Path Page |
| :---: | :---: |
| ![Runes](./screenshots/image-8.png) | ![Runes Detailing](./screenshots/image-9.png)|
| *Runes Maping.* | *Dynamic Section Rendering: Runes tree.* |

---

## 🛠️ Tech Stack & React Concepts

### ⚛️ Frontend Architecture
* **Functional Components & Hooks**: Modern implementation based solely on Hooks (`useState`, `useEffect`, `useRef`).
* **Advanced Memoization**: Using `useMemo` and `useCallback` to stabilize function references and prevent costly re-renders in lists of 160+ champions.
* **Language preferences** use a Zustand store. i18next and react-i18next supply the bundled English, Romanian, Russian, Latin American Spanish, and Brazilian Portuguese translations.
* **Catalog state** uses a Zustand store to fetch and cache champions, items, and runes by language.

### 🎨 Design and UI (Hextech aesthetic)
* **Component styles** use Tailwind CSS, inline styles, and local rules for interactive states and animations.
* **League UI System**: Implementation of brand colors: **Hextech Gold (#c8aa55)** and **Deep Navy (#010a13)**.
* **Responsive Grid**: Flexible Tailwind grid that maintains LoL card proportions regardless of resolution.

### ⚙️ Detailed Business Logic
* **Stateful URL Filtering**: Search filters (tags, sorting, query) are synchronized directly in the URL via `useSearchParams`, allowing page state to be saved.
* **Build Tree Algorithm**: Recursive algorithm for building the object hierarchy in `ItemPopover`, using a lookup map for $O(1)$ performance.
* **Accordion Logic**: Radix Collapsible keeps the open item category synchronized with the URL.

---

## 🧠 Project Details & Development Environment

* **Data Source**: Integration with the Dragon Data (Riot Games) JSON format for version agnostic data.
* **Workflow**: Developed on **Fedora Linux** using **VSCODE** for maximum productivity in the JavaScript system.
* **Standards**: The code follows the principles of **DRY (Don't Repeat Yourself)** and **KISS (Keep It Simple, Stupid)**.

---

## 👤 Author

**Radu Pavlovschii**
*Information Technology Student & Junior React Dev*

---
