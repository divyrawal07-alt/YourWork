# YourWork

A clean, responsive project management dashboard built with React 18, Vite, Redux Toolkit, and Tailwind CSS. Designed with a minimal, high-whitespace layout and simulated real-time WebSocket status updates.

## Live Demo

- **Live Demo:** _Coming soon — add deployed URL here_

## Screenshots

> Placeholder — add desktop and mobile screenshots here once deployed.
>
> - `Desktop Dashboard View`
> - `Mobile Card View`
> - `Create / Edit Project Modal`

---

## Features

- **Responsive Project List:** Displays project name, status badge (`Planning`, `Active`, `On Hold`, `Completed`), and creation date in a semantic table on desktop (`md` and above) and stacked cards on mobile.
- **Full CRUD with Validation & Confirmation:**
  - Add and edit projects in an accessible modal dialog (`ProjectFormModal`) with inline validation (project name required, minimum 3 characters) and a status `<select>`.
  - Delete projects via an explicit confirmation dialog (`ConfirmDialog`).
  - Full keyboard support (`Esc` closes modals, Tab focus trapping, focus restoration on close).
- **Debounced Search, Filtering & Sorting:**
  - Name search debounced by ~300ms (`useDebounce`).
  - Filter by status (`All`, `Planning`, `Active`, `On Hold`, `Completed`).
  - Sort by `Newest first`, `Oldest first`, or `Name (A–Z)`.
  - Friendly `EmptyState` with one-click filter reset when no results match.
- **Simulated Real-Time Status Updates:**
  - `MockSocket` mimics the WebSocket lifecycle (`connect`, `disconnect`, `onopen`, `onmessage`, `onclose`) using `setInterval`.
  - Emits random status transitions every 5–8 seconds, updating Redux state, pulsing the header `Live` badge, displaying a `Toast` notification, and briefly highlighting the updated row/card.
- **Persistent State:** Projects are persisted to `localStorage` (`yourwork_projects_v1`) so changes survive page refreshes.

---

## Tech Stack

- **UI Library:** React 18 + Vite
- **State Management:** Redux Toolkit (`@reduxjs/toolkit`) + `react-redux`
- **Styling:** Tailwind CSS v3 (theme tokens defined in `tailwind.config.js`)
- **Icons:** `lucide-react`

---

## Setup & Run Instructions

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Create a production build
npm run build
```

---

## Folder Structure

```text
src/
├── app/
│   └── store.js                  # Redux store + localStorage subscription
├── components/
│   ├── ConfirmDialog.jsx         # Accessible delete confirmation alertdialog
│   ├── EmptyState.jsx            # Empty / no-matches state with reset or create CTA
│   ├── Header.jsx                # Brand wordmark, Live status pill, New Project button
│   ├── ProjectCard.jsx           # Mobile card view for a single project
│   ├── ProjectFormModal.jsx      # Create/edit modal with validation and focus trap
│   ├── ProjectTable.jsx          # Desktop table view and date formatter
│   ├── SearchFilterBar.jsx       # Debounced search, status filter, and sort controls
│   ├── StatCards.jsx             # Summary cards (Total, Active, On Hold, Completed)
│   ├── StatusBadge.jsx           # Accessible status pill component
│   └── Toast.jsx                 # Live update toast notification
├── data/
│   └── mockProjects.js           # 10 initial realistic projects + status constants
├── features/
│   └── projects/
│       ├── projectsSlice.js      # State, reducers, and localStorage helpers
│       └── selectors.js          # Memoised createSelector queries & stats
├── hooks/
│   ├── useDebounce.js            # Generic 300ms debounce hook
│   └── useProjectSocket.js       # Connects MockSocket on mount, cleans up on unmount
├── services/
│   └── mockSocket.js             # WebSocket-like mock service powered by setInterval
├── App.jsx                       # Page layout, skeleton state, modal orchestration
├── index.css                     # Tailwind directives and base typography
└── main.jsx                      # React 18 root + Redux Provider
```

---

## How the Redux Store Is Organised

All shared application state lives in `src/features/projects/projectsSlice.js`:

- `projects`: Array of `{ id, name, status, createdAt }` objects hydrated safely from `localStorage` (falling back to `mockProjects`).
- `searchQuery`: Current debounced search term.
- `statusFilter`: `'All'` or one of the four statuses.
- `sortBy`: `'newest' | 'oldest' | 'name'`.
- `isLive`, `lastUpdatedId`, `toast`: Real-time socket connection state, row highlight ID, and active toast notification.

`src/app/store.js` subscribes to store updates and writes `projects` to `localStorage` only when the `projects` array reference changes, keeping reducers pure.

Derived views use memoised `createSelector` selectors in `src/features/projects/selectors.js`:
- `selectProjectStats`: Computes `total`, `planning`, `active`, `onHold`, and `completed` counts in a single pass.
- `selectFilteredAndSortedProjects`: Filters by `searchQuery` and `statusFilter`, then sorts a shallow copy according to `sortBy`.

---

## How the MockSocket Simulation Works

1. `src/services/mockSocket.js` defines `MockSocket`, exposing `connect()`, `disconnect()`, `onopen`, `onmessage`, and `onclose`.
2. After opening, it runs a `setInterval` loop that emits a `STATUS_UPDATE` JSON payload every 5–8 seconds, picking a random project from current state and transitioning it to a different status.
3. `src/hooks/useProjectSocket.js` connects the socket on mount, stores the latest `projects` list in a `useRef` (preventing stale closures and unnecessary reconnects), dispatches `updateProjectStatus`, schedules highlight/toast auto-dismissal timers, and cleans up every timer and the interval on unmount.

---

## Design Decisions

- **Colour Palette & Contrast:** All colours are defined as semantic Tailwind tokens in `tailwind.config.js` (`primary`, `primary-hover`, `primary-text`, `primary-soft`, `primary-border`, `canvas`, `surface`, `ink`, `muted`, `line`). White/stone neutrals dominate the canvas while orange (`#EA580C` / `#C2410C`) acts purely as an accent on primary actions, focus rings, active highlights, and the total count.
- **Layout:** High whitespace, `1px` subtle borders, `8px` (`rounded-control`) and `12px` (`rounded-card`) radii, and minimal shadows keep the focus on scannable project status data across desktop tables and mobile cards.

---

## Future Improvements

- Add unit and integration tests with Vitest and React Testing Library for reducers, selectors, and modal interactions.
- Support pagination or virtualised rows for large project datasets.
- Add project descriptions, assignees, and activity history logs per project.
- Replace `MockSocket` with a real WebSocket/SSE client and REST/GraphQL persistence layer.
