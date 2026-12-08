# Samaan Frontend — Architecture Overview

## 1. Project at a glance

This repository contains the frontend for **Samaan**, a mini online store built with React and TypeScript. The application has a public landing page and an authenticated shopping experience with product discovery, product details, a cart, profile completion, and a cash-on-delivery checkout flow.

This document describes the implementation present in the supplied ZIP. It does not assume backend behavior beyond the API contract used by the frontend.

### Technology stack

| Technology | Where it is used | Purpose in this project |
|---|---|---|
| React 19 | `src/` | Component-based UI and local component state |
| TypeScript 6 | `.ts`, `.tsx` | Types for users, products, cart data, props and Redux |
| Vite 8 | `vite.config.ts`, scripts | Development server and production build |
| Tailwind CSS 4 | `src/index.css`, JSX classes | Utility-first styling and responsive layouts |
| Redux Toolkit | `src/app/store.ts`, `src/features/` | Shared application state and async request lifecycle |
| React Redux | `main.tsx`, components/pages | Connect React components to the Redux store |
| React Router DOM 7 | `App.tsx`, pages/components | Client-side routes, nested layouts and navigation |
| Framer Motion | Landing components | Animation for landing-page statistics and trending carousel |
| Lucide React | UI components | Icons |
| React Hot Toast | `CustomToaster.tsx` and handlers | User feedback for success/failure |
| `json-server` | `package.json`, `data.json` | A separate mock users endpoint on port 3000 |
| Zod | dependency only | Present in dependencies; no Zod usage appears in the inspected `src/` files |

## 2. High-level architecture

The frontend is a client-rendered React SPA. `main.tsx` mounts the app, wraps it in the Redux Provider, and `App.tsx` installs React Router and declares routes. Feature pages use shared components and dispatch Redux thunks. Thunks call the backend using `fetch`, parse JSON, check `response.ok`, and return payloads to reducers.

```mermaid
flowchart TD
  A[index.html] --> B[src/main.tsx]
  B --> C[Redux Provider + store]
  C --> D[src/App.tsx]
  D --> E[React Router]
  E --> F[Landing page]
  E --> G[AuthInitializer]
  G --> H[Login / Signup]
  G --> I[ProtectedLayout]
  I --> J[AppLayout]
  J --> K[Home / Product / Cart / Checkout / Profile]
  K --> L[Components]
  L --> M[Redux slices + async thunks]
  M --> N[fetch HTTP requests]
  N --> O[Backend API :5000]
```

The app's main state domains are:

- `auth`: current user, authentication flag, auth request status and error.
- `products`: product list, search results, selected product and request statuses.
- `cart`: server-returned cart and cart request status.
- `ui`: sidebar visibility and a dark-mode flag.
- `main`: a separate demo users list/search state. No current component imports this slice's actions.

## 3. Entry point and providers

1. `index.html` provides the root DOM element.
2. `src/main.tsx` calls `createRoot(...).render(...)`.
3. React `StrictMode` wraps the app.
4. React Redux `Provider` receives `store` from `src/app/store.ts`.
5. `src/App.tsx` renders `BrowserRouter`, the toaster, and route definitions.

`src/App.css` is not imported by `main.tsx` or `App.tsx` in the inspected source. The active global stylesheet is `src/index.css`.

## 4. Folder structure

```text
src/
├── app/
│   └── store.ts
├── assets/
├── components/
│   ├── cart/
│   ├── checkout/
│   ├── dashboard/
│   └── signup/
├── features/
├── pages/
├── types/
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

- `app/`: Redux store setup and exported state/dispatch types.
- `features/`: Redux slices and async thunks grouped by domain.
- `pages/`: route-level screens and the authenticated shell layout.
- `components/`: reusable UI and feature subcomponents.
- `types/`: shared TypeScript interfaces.
- `assets/`, `public/`: bundled and static visual assets.

For the full file-by-file inventory, see [folder-structure.md](./folder-structure.md).

## 5. Routing and layouts

Routes are declared in `src/App.tsx`.

- `/` renders the public `LandingPage`.
- `AuthInitializer` wraps `/login`, `/signup`, and the authenticated route tree. It dispatches `checkAuth()` on mount/location-derived dependency changes.
- `ProtectedLayout` checks `auth.isCheckingAuth` and `auth.isAuthenticated`. It shows a checking message, redirects unauthenticated users to `/login`, or renders its nested route through `Outlet`.
- `AppLayout` provides `Navbar`, `Header`, and the nested page `Outlet`.
- Authenticated child routes include `/home`, `/about`, `/contact`, `/profile`, `/product/:id`, `/cart`, `/checkout`, and `/order-success`.
- `*` renders the local `NotFound` component.

There is no standalone `ProtectedRoute` component; `ProtectedLayout` performs that role. More detail: [routing-and-navigation.md](./routing-and-navigation.md).

## 6. Component architecture

Pages are route-level composition points. They delegate focused work to components:

- `Home` owns the search string and composes `SearchBar` + `DashBoard`.
- `DashBoard` reads products/search state, owns filter/modal state, and composes `ProductFilters`, `ProductCard`, and `ProductModal`.
- `ProductCard` uses `AddToCart`.
- `ProductDetails` fetches a product by route parameter and uses `AddToCart`.
- `Cart` reads the shared cart and dispatches quantity/removal/clear operations.
- `CheckOut` validates the user's delivery-profile completeness using `ProfileUtils` and displays `ProfileCompletion` if required fields are missing.

See [component-architecture.md](./component-architecture.md).

## 7. State management and data flow

The store is configured with `configureStore` in `src/app/store.ts`. `RootState` and `AppDispatch` are inferred from the configured store. Components select data with `useSelector` and dispatch typed async thunks using `useDispatch<AppDispatch>()`.

Typical request cycle:

```mermaid
sequenceDiagram
  participant UI as React component
  participant D as Redux dispatch
  participant T as createAsyncThunk
  participant API as Backend API
  participant R as Slice extraReducers
  UI->>D: dispatch(fetchSomething(input))
  D->>T: pending action
  T->>API: fetch(...)
  API-->>T: HTTP response / JSON
  T-->>R: fulfilled(payload) or rejected(error)
  R->>R: update state
  R-->>UI: useSelector receives new state
  UI->>UI: re-render from selected state
```

The product, cart, and auth thunks use the backend at `http://localhost:5000`. `TrendingProducts` separately fetches `http://localhost:4000/trending`. The `mainSlice` demo thunks call `http://localhost:3000/users`.

## 8. Authentication model

The frontend sends `credentials: "include"` on auth and cart requests, allowing the browser to include cookies. Login/signup return a user object to Redux; `checkAuth` calls `/api/auth/getMe` on initialization to restore user state after a reload. The session cookie itself is expected to be managed by the backend and is not readable by JavaScript when configured HTTP-only.

The frontend uses server-backed session authentication rather than storing an auth token in localStorage. Backend cookie flags, session store, session expiry and server-side authorization cannot be verified from this frontend ZIP.

See [authentication-flow.md](./authentication-flow.md).

## 9. API integration

The code uses native `fetch`; there is no shared API client module in the supplied source. API URLs are hardcoded in feature slices/components. Most thunks parse JSON before checking `response.ok` and throw an `Error` containing the server message on failure. Cart and auth calls include credentials. Product-list/detail/search requests do not currently set `credentials: "include"`.

See [api-and-data-flow.md](./api-and-data-flow.md).

## 10. Important implementation boundaries

- Checkout is currently a frontend flow: `CheckOut` checks profile completeness and navigates to `/order-success`. No order-creation endpoint is called in the supplied code.
- `OrderSuccess` clears the cart through `clearCart` when the user chooses Continue Shopping; the success page itself does not prove an order was persisted.
- Trending cards are loaded from a different local origin/port (`:4000`) than the main API (`:5000`).
- `mainSlice` is registered in the store but appears unused by the current React components.
- `src/App.css` appears to contain starter-template styles and is not imported.
- `zod` is installed but no Zod schema/validator is used in the inspected frontend source.

These are important viva distinctions: explain what the current code actually does, then identify what would be needed for production.

## 11. Suggested explanation to a manager

> “The frontend is a React and TypeScript single-page application. The route tree separates the public landing page, authentication screens, and protected shopping pages. Redux Toolkit manages shared authentication, product, cart and UI state. Async thunks call backend endpoints with `fetch`; reducers update loading, success and error states, and components subscribe to those updates. The shopping shell is composed from a header, sidebar and nested route outlet. Product search is debounced in the search component, while filtering and sorting are derived locally in the dashboard. Cart and profile data are server-backed. Checkout currently validates the delivery profile and presents a COD confirmation path, but order persistence is not implemented in this frontend snapshot.”
