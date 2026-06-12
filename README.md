# 📌 MemoWall

A beautiful, functional sticky-note board app — built with React, TypeScript, Vite, and Tailwind CSS.

> **Live demo-ready**: All data stored in `localStorage`. No backend needed.

---

## ✨ Features

- **Add memos** — title, content, colour, tags
- **Auto-tag parsing** — `#hashtags` in content are extracted automatically
- **Edit memos** — modal dialog with full field editing
- **Drag & drop reorder** — powered by `@dnd-kit/sortable`, works on mobile too
- **Complete / incomplete toggle** — with visual feedback (desaturated, strikethrough, Done badge)
- **Clear completed / Clear all** — with confirmation dialog
- **Tag filtering** — click tag chips on cards to filter; OR logic across selected tags
- **Status filtering** — All / Active / Done / Untagged
- **Color filtering** — Show only a colour; or Exclude a colour
- **Combination filters** — tag + status + color all work together
- **Dark mode** — system preference detected; toggle via header button; saved to localStorage
- **Responsive** — works on desktop, tablet, and mobile
- **Empty states** — friendly UI for both "no memos" and "no filter results"
- **Keyboard accessible** — all interactions reachable via keyboard

---

## 🗂 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Top nav, theme toggle
│   ├── AddMemoForm.tsx     # Collapsible add-memo form
│   ├── MemoBoard.tsx       # DnD context + sortable grid
│   ├── MemoCard.tsx        # Sticky note card + drag overlay
│   ├── EditMemoDialog.tsx  # Modal for editing a memo
│   ├── FilterBar.tsx       # Status / tag / colour filters
│   ├── ActionsBar.tsx      # Summary + clear buttons
│   ├── ColorPicker.tsx     # Colour swatch selector
│   ├── TagInput.tsx        # Tag input with chip removal
│   ├── TagChips.tsx        # Display tags on cards
│   ├── EmptyState.tsx      # Empty board & no-results states
│   └── ConfirmDialog.tsx   # Reusable confirmation modal
├── hooks/
│   ├── useMemos.ts         # Memo CRUD + localStorage sync
│   ├── useFilter.ts        # Filter state management
│   └── useTheme.ts         # Light / dark mode with persistence
├── types/
│   └── memo.ts             # TypeScript types & interfaces
└── utils/
    ├── memoUtils.ts        # Helpers: create, update, filter, tag parse
    └── cn.ts               # clsx + tailwind-merge utility
```

---

## 🚀 Local Development

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/your-username/memo-wall.git
cd memo-wall

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🏗 Build for Production

```bash
npm run build
```

Output is in the `dist/` folder.

To preview the production build locally:

```bash
npm run preview
```

---

## ☁️ Deploy to Vercel

### Option A — Vercel CLI (recommended)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

### Option B — Vercel Dashboard (GUI)

1. Push your project to a GitHub / GitLab / Bitbucket repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect the Vite framework.
4. Set the following (usually auto-detected):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Click **Deploy** — done!

The `vercel.json` in this repo configures SPA rewrites (all routes → `index.html`) and basic security headers automatically.

---

## ⚙️ Configuration Notes

| File | Purpose |
|---|---|
| `vercel.json` | SPA rewrite rules + security headers |
| `vite.config.ts` | Vite + Tailwind + single-file plugin |
| `src/index.css` | Tailwind import + custom animations |

---

## 🎨 Design Notes

### Visual Style
- **Palette**: Warm neutrals for background, soft pastels for memo cards
- **Fonts**: Inter (Google Fonts) — clean, readable, productivity-oriented
- **Memo cards**: Subtle random rotation (-4° to +4°) + small XY offset for a natural "pinned" feel
- **Animations**: Scale-in for new memos; smooth modal transitions

### State Management
- Pure React `useState` + `useCallback` hooks — no external state library needed for this scope
- All state lives in `useMemos` hook; filter state in `useFilter` hook
- `useEffect` syncs state to `localStorage` on every change

### Filter Logic
- **Tag filter**: OR logic — memo matches if it has **any** of the selected tags
- **Color filter**: Can include (show only) AND exclude (not) colours; mutually exclusive per colour
- **Status + tag + colour** all combine with AND logic (all active filters must match)

### Drag & Drop
- **Library**: `@dnd-kit/core` + `@dnd-kit/sortable`
- **Strategy**: `rectSortingStrategy` for a grid layout
- **Sensors**: `PointerSensor` (mouse) with 6px activation distance; `TouchSensor` with 200ms delay for mobile
- **Overlay**: `DragOverlay` renders a clone while dragging; original card becomes a placeholder
- **Persistence**: `reorderMemos` updates order indices and saves to localStorage immediately

### Edit Flow
- Modal dialog (`EditMemoDialog`) to avoid inline-edit complexity and accidental triggers
- Opens on Edit button; closes on Cancel, Save, Escape, or backdrop click
- Tags parsed from content on save — merged with explicitly added tags

---

## 📄 License

MIT — use freely, attribution appreciated.
