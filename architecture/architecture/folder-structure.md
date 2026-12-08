# Folder Structure and File Responsibilities

This inventory is based on the supplied ZIP. “Imports/used by” describes static import relationships visible in the frontend source; runtime use may also occur through route declarations or JSX composition.

## Root files

| File | Responsibility / why it exists | Relationships |
|---|---|---|
| `index.html` | Vite HTML shell and root mount point. | Loads the compiled entry module. |
| `package.json` | Scripts and dependency manifest. `dev`, `build`, `lint`, `preview`, and `server` scripts are defined. | Vite, TypeScript, React, Redux Toolkit, Tailwind, Router, Framer Motion, Lucide, toast and json-server dependencies. |
| `package-lock.json` | Locks dependency resolution. | npm install/build reproducibility. |
| `vite.config.ts` | Vite configuration with React and Tailwind Vite plugins. | Build/dev tooling. |
| `tsconfig.json` | TypeScript project references. | `tsconfig.app.json`, `tsconfig.node.json`. |
| `tsconfig.app.json` | Type-checking options for app code. | React/TypeScript source. |
| `tsconfig.node.json` | Type-checking options for Node/Vite config. | Tooling config. |
| `eslint.config.js` | ESLint configuration. | Lint script. |
| `.gitignore` | Excludes generated/local files from Git. | Git workflow. |
| `README.md` | Original project-level readme. | Project onboarding. |
| `data.json` | Mock JSON-server data; `package.json` starts it on port 3000. | `mainSlice` demo users API; not the main store API. |

## Application bootstrap and store

| File | Responsibility | Imports / used by |
|---|---|---|
| `src/main.tsx` | Mounts React under `StrictMode` and Redux `Provider`; imports global CSS. | Imports `App`, `store`, `index.css`. |
| `src/App.tsx` | Declares browser router, public/auth/protected route tree, toaster and 404 view. | Imports all route pages/layout wrappers and `CustomToaster`. |
| `src/app/store.ts` | Configures Redux root reducer and exports `RootState`, `AppDispatch`. | Imports all five reducers; types are consumed throughout components/pages. |
| `src/index.css` | Global Tailwind import, font, CSS variables, base styles, scrollbar and small custom animations. | Imported by `main.tsx`. |
| `src/App.css` | Contains starter-template-style CSS selectors (`.counter`, `.hero`, `#center`, etc.). | No import found in `main.tsx` or `App.tsx`; appears inactive. |

## Redux feature files

| File | Responsibility | Important relationships |
|---|---|---|
| `src/features/authSlice.ts` | User/auth state and thunks for session check, signup, login, logout and profile update. | Uses types from `types/user.ts`; dispatched by `AuthInitializer`, `Login`, `SignUp`, `LogoutButton`, `Profile`. |
| `src/features/productSlice.ts` | Product list, product details, search results and request statuses. | Uses `types/product.ts`; dispatched by `DashBoard`, `SearchBar`, `ProductDetails`. |
| `src/features/cartSlice.ts` | Server-backed cart fetch/add/update/remove/clear operations. | Uses `types/cart.ts`; dispatched by `AppLayout`, `AddToCart`, `Cart`, `OrderSuccess`. |
| `src/features/uiSlice.ts` | Sidebar and theme toggles. | Used by `AppLayout`, `Navbar`, `Header`; `isDarkMode` is toggled but no theme application is visible. |
| `src/features/mainSlice.ts` | Demo user list and search thunks against JSON-server port 3000. | Registered as `state.main`; no importing component/action dispatch found in current source. |

## Shared types

| File | Responsibility | Consumers |
|---|---|---|
| `src/types/user.ts` | `User`, `SignupCredentials`, `UpdateProfileCredentials`, `LoginCredentials`. | `authSlice`, `Profile` and auth UI. |
| `src/types/product.ts` | `ProductPreview` and extended `Product`. | Product slice, dashboard, cards, modal, product details and cart types. |
| `src/types/cart.ts` | `CartItem`, `Cart`, `CartResponse`, `QuantityAction`. | Cart slice and cart UI. `CartResponse` is declared but current thunks read response properties directly. |
| `src/types/checkout.ts` | `CheckoutFormData`. | No import found in the inspected source. |

## Pages

| File | Responsibility / what it renders | Relationships |
|---|---|---|
| `src/pages/LandingPage.tsx` | Public marketing/landing composition. | `LandingNavbar`, `LandingHero`, `LandingStats`, `WhySamaanFooter`, `TrendingProducts`. |
| `src/pages/Home.tsx` | Home route; owns search text and composes search + dashboard. | `SearchBar`, `DashBoard`. |
| `src/pages/Login.tsx` | Login form, field validation, dispatches `loginUser`, redirects on auth. | `authSlice`, Redux store types, React Router, toast. |
| `src/pages/SignUp.tsx` | Signup form, local validation, dispatches `signupUser`. | Signup subcomponents, `authSlice`, Router, toast. |
| `src/pages/AppLayout.tsx` | Authenticated application shell: sidebar, header, nested route content; fetches cart on mount. | `Header`, `Navbar`, `Outlet`, `cartSlice`, `uiSlice`. |
| `src/pages/ProductDetails.tsx` | Loads `/product/:id` using `useParams`; displays details and add-to-cart. | `productSlice`, `AddToCart`. |
| `src/pages/Cart.tsx` | Cart list, quantity controls, remove/clear and summary. | `cartSlice`, Redux, Router, toast. |
| `src/pages/CheckOut.tsx` | Checks profile delivery fields and displays checkout summary/COD action. | `ProfileUtils`, `ProfileCompletion`, Redux, Router. |
| `src/pages/OrderSuccess.tsx` | Confirmation-style UI and clears cart through `clearCart`; can navigate back to home. | `cartSlice`, auth/cart selectors, Router, Framer Motion. |
| `src/pages/Profile.tsx` | Profile form and `updateProfile` dispatch. | `authSlice`, Redux, toast. |
| `src/pages/About.tsx` | Static about/brand page. | Lucide icons. |
| `src/pages/Contact.tsx` | Static contact information page. | Lucide icons. |

## Shared components

| File | Responsibility | Used by |
|---|---|---|
| `src/components/AuthInitializer.tsx` | Dispatches `checkAuth()` and renders nested routes. | Route wrapper in `App.tsx`. |
| `src/components/ProtectedLayout.tsx` | Waits for auth check, redirects unauthenticated users, otherwise renders `Outlet`. | Protected route group in `App.tsx`. |
| `src/components/Header.tsx` | Top header, sidebar toggle, brand/home navigation, cart count/navigation and logout. | `AppLayout`. |
| `src/components/Navbar.tsx` | Sidebar navigation via `NavLink`, responsive toggle behavior. | `AppLayout`. |
| `src/components/NavbarFooter.tsx` | Sidebar footer/profile-related display. | `Navbar`. |
| `src/components/LogoutButton.tsx` | Dispatches logout thunk and navigates to login. | `Header` or navigation UI. |
| `src/components/CustomToaster.tsx` | Configures global React Hot Toast host. | `App.tsx`. |
| `src/components/SearchBar.tsx` | Controlled search input and 400 ms debounce effect. | `Home`. |
| `src/components/DashBoard.tsx` | Loads products, filters/sorts locally, owns selected modal product. | `Home`; composes dashboard subcomponents. |
| `src/components/TrendingProducts.tsx` | Fetches and animates trending content from port 4000. | `LandingPage`. |
| `src/components/LandingNavbar.tsx` | Public landing navigation. | `LandingPage`. |
| `src/components/LandingHero.tsx` | Marketing hero and CTA. | `LandingPage`. |
| `src/components/LandingStats.tsx` | Animated statistics; `StatItem` is local to the file. | `LandingPage`. |
| `src/components/WhySamaanFooter.tsx` | Marketing/footer content. | `LandingPage`. |

## Feature-specific components

### `src/components/dashboard/`

- `ProductCard.tsx`: renders a product preview and embeds `AddToCart`; receives `product` and `setSelectedProduct`.
- `ProductModal.tsx`: displays the selected preview in a modal and exposes close/continue callbacks.
- `ProductFilters.tsx`: controlled category, price, rating and sort controls; receives values and setters from `DashBoard`.
- `NoProduct.tsx`: reusable empty-state UI. The current `DashBoard` has its own inline empty state and the `NoProduct` import is commented out, so this component is not currently used there.

### `src/components/cart/`

- `AddToCart.tsx`: finds the product in global cart state, shows add button or quantity controls, and dispatches cart thunks.

### `src/components/checkout/`

- `ProfileUtils.tsx`: defines required delivery fields and calculates completion percentage/missing fields.
- `ProfileCompletion.tsx`: explains missing delivery information and navigates to `/profile`.

### `src/components/signup/`

- `SignUpInput.tsx`: reusable controlled text/email input with icon and validation error.
- `PasswordInput.tsx`: controlled password field with show/hide toggle.
- `SignUpHeader.tsx`: signup title/brand block.
- `SignUpFooter.tsx`: link to login.

## Assets

- `src/assets/hero.png`, `src/assets/react.svg`, `src/assets/vite.svg`: bundled assets. `hero.png` is available to the app source if imported; React/Vite SVGs appear to be starter assets.
- `public/bg1.png`, `public/favicon.svg`, `public/icons.svg`: public static files served from the root URL.

## Notes on reuse and coupling

- Generic visual primitives are concentrated in `components/` and subfolders.
- Feature components still know about Redux in places: `AddToCart` dispatches cart thunks directly; `SearchBar` dispatches product thunks directly.
- `DashBoard` combines data selection, filter state, sorting and modal orchestration. It is feature-specific rather than a general-purpose component.
- `ProfileUtils` is a pure helper and is reusable by checkout-related components.
- `mainSlice` and `CheckoutFormData` appear unused in this snapshot; confirm whether they are intentionally retained before removing them.
