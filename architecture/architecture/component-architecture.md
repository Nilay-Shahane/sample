# Component Architecture

## 1. Composition model

The app uses route-level page components to compose smaller feature components. Layout components provide shared chrome around nested routes. Data ownership is split between Redux for cross-route/server-backed data and React local state for temporary UI state.

## 2. Actual component trees

### Application and protected shopping shell

```mermaid
flowchart TD
  Main[main.tsx: StrictMode + Provider] --> App[App.tsx: BrowserRouter]
  App --> Toast[CustomToaster]
  App --> Landing[LandingPage]
  App --> Init[AuthInitializer]
  Init --> AuthPages[Login / SignUp]
  Init --> Guard[ProtectedLayout]
  Guard --> Layout[AppLayout]
  Layout --> Header[Header]
  Layout --> Nav[Navbar]
  Nav --> NavFooter[NavbarFooter]
  Layout --> Outlet[Outlet: active page]
  Outlet --> Home[Home]
  Outlet --> Profile[Profile]
  Outlet --> Cart[Cart]
  Outlet --> Product[ProductDetails]
  Outlet --> Checkout[CheckOut]
```

### Home and product discovery

```mermaid
flowchart TD
  Home[Home] --> Search[SearchBar]
  Home --> Dashboard[DashBoard]
  Dashboard --> Filters[ProductFilters]
  Dashboard --> Grid[ProductCard list]
  Grid --> Add[AddToCart]
  Dashboard --> Modal[ProductModal, conditional]
  Dashboard --> ProductRoute["navigate('/product/:id')"]
```

`Home` owns `search` and `setSearch`. Both `SearchBar` and `DashBoard` receive the same value. `SearchBar` triggers a debounced network request; `DashBoard` selects `searchResults` when the trimmed search string is non-empty, otherwise `products`.

`DashBoard` owns:
- `selectedProduct` — which preview is displayed in the modal.
- `category`, `priceRange`, `minRating`, `sortBy` — local filter/sort controls.

It uses `useMemo` for the filtered/sorted array and category options. The product records themselves live in Redux.

### Product details

`ProductDetails` reads `id` from `useParams`, dispatches `fetchProductById(id)`, selects `selectedProduct` and `detailsStatus`, and renders `AddToCart` when details are available. Its effect dispatches `clearSelectedProduct()` during cleanup.

### Cart and checkout

```mermaid
flowchart TD
  ProductCard[ProductCard] --> AddToCart[AddToCart]
  ProductPage[ProductDetails] --> AddToCart
  AddToCart --> CartThunk[cartSlice thunks]
  CartPage[Cart] --> CartThunk
  CartThunk --> CartState[Redux cart state]
  CartState --> Header[Header cart count]
  CartState --> CartUI[Cart page and quantity controls]
  CartState --> Checkout[CheckOut]
  Checkout --> ProfileUtil[ProfileUtils]
  ProfileUtil --> Complete{Delivery fields complete?}
  Complete -->|No| Completion[ProfileCompletion]
  Complete -->|Yes| COD[Checkout confirmation UI]
  COD --> Success[OrderSuccess]
  Success --> Clear[clearCart thunk]
```

## 3. Component responsibilities and props

| Component | Inputs (props) | Local state / Redux ownership | Responsibility |
|---|---|---|---|
| `Home` | None | Local `search` | Shared search text owner; composes search and dashboard. |
| `SearchBar` | `search`, `setSearch` | No independent search state; dispatches product thunks | Controlled input and 400 ms debounce. |
| `DashBoard` | `search`, `setSearch` | Local filters/modal; selects product Redux state | Filtering/sorting, product grid and modal coordination. |
| `ProductFilters` | Categories, current values, setter callbacks | No state for the filter values | Controlled filter inputs. |
| `ProductCard` | `product`, `setSelectedProduct` | Reads/dispatches through `AddToCart` child | Product preview and modal selection. |
| `ProductModal` | Selected product, close callback, continue callback | No independent selected-product state | Preview overlay and navigation action. |
| `AddToCart` | `product: ProductPreview` | Selects cart state; dispatches add/update | Shows add button or quantity stepper. |
| `ProfileCompletion` | `user` | Uses navigation | Shows missing delivery fields and profile CTA. |
| `SignUpInput` | Label, value, placeholder, icon, error, `onChange` | Controlled by parent | Reusable signup field. |
| `PasswordInput` | Label, value, placeholder, error, show state, callbacks | Controlled by parent | Password field and visibility toggle. |

## 4. State ownership: local vs global

### Global Redux state

Use Redux when the data is shared across routes/components or represents server-backed domain state:

- Auth user and session-check state: `authSlice`.
- Product list/search/detail result: `productSlice`.
- Cart: `cartSlice`.
- Sidebar/theme flags: `uiSlice`.

### Local React state

Use local state when the value is temporary and belongs to one screen or component:

- Login and signup input values, validation flags, password visibility.
- Profile edit form values.
- Home search text.
- Dashboard filters and selected modal product.
- Trending product request state.
- Sidebar's visible state is global because `Header` and `Navbar` both toggle/read it.

## 5. Parent-child communication

The app uses ordinary props and callbacks for downward data and upward events.

Example: `Home` passes `search` and `setSearch` to `SearchBar`. The input calls `setSearch(newValue)`. React updates `Home`; the new `search` value flows back into both children. This is a controlled-component pattern.

Example: `DashBoard` passes filter values and setters to `ProductFilters`. `ProductFilters` does not own the actual selected filter; it reports changes to the parent. The parent computes the visible products.

## 6. Composition and reuse

Good examples:
- `AppLayout` composes header, sidebar and outlet rather than duplicating them on every authenticated route.
- `ProductCard` reuses `AddToCart`, so add/quantity behavior is shared between product-list cards and product detail page.
- Signup field components centralize repeated input markup.
- `ProfileUtils` centralizes the required delivery field list and completion calculation.

Feature-specific components:
- `ProductModal`, `ProductFilters`, and `ProductCard` are specific to product discovery.
- `ProfileCompletion` is checkout-specific.
- `AddToCart` is cart-domain-specific but reusable across product surfaces.

## 7. Architectural trade-offs

`DashBoard` is the orchestration component and therefore has several responsibilities: selecting the base dataset, filtering, sorting, deriving categories, fetching initial products, and coordinating the modal. For this assessment-sized app this is understandable, but if it grows, extract pure selectors/helpers for filtering and sorting before introducing a large state-management abstraction.

`ProductModal` receives a setter-shaped callback (`setSelectedProduct`) but the parent passes a zero-argument close callback. It works as a close action but the prop name/type may imply a broader setter contract than the component needs. A simpler `onClose: () => void` would communicate intent better.
