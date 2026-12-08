# Product Discovery, Cart and Checkout Flow

## 1. Product catalogue loading

`Home.tsx` renders `SearchBar` and `DashBoard`. `DashBoard` selects `products`, `searchResults`, `productsStatus`, `searchStatus` and `error` from `state.products`.

On mount, if `productsStatus === "idle"`, it dispatches `fetchProducts()`. The thunk GETs `/api/products`, reads `data.products`, and the fulfilled reducer stores the array in `state.products`.

## 2. Search and debounce

`Home` owns the search string. `SearchBar` receives `search` and `setSearch` as props. Its `useEffect` schedules a 400 ms timeout whenever `search` changes and clears the previous timeout during cleanup.

- Empty/whitespace query: dispatch `clearSearchResults()` and `fetchProducts()`.
- Non-empty query: dispatch `searchProducts(search.trim())`.

The search thunk calls `/api/products/search?search=${encodeURIComponent(search)}`. `DashBoard` chooses `searchResults` as its base dataset when `search.trim()` is truthy; otherwise it uses `products`.

**Important race condition:** clearing the timer only prevents a request that has not started. It does not cancel an already-running fetch. If a user types “head”, then “headphones”, and the first request completes last, its fulfilled action can overwrite the newer search results. The code has no `AbortSignal`, request-id guard or latest-query comparison.

## 3. Filtering and sorting

`DashBoard` keeps these values locally:
- `category` (default `"All"`)
- `priceRange` (default `"all"`)
- `minRating` (default `0`)
- `sortBy` (default `"default"`)

`ProductFilters` receives these values and setter callbacks. The dashboard derives the visible list with `useMemo`:
1. Pick search results or full products.
2. Filter by category.
3. Filter by price band.
4. Filter by minimum rating (`rating ?? 0`).
5. Sort by ascending or descending price.

Category options are derived from the product list using a `Set`. These are client-side filters over the currently loaded list; there is no filter query sent to the backend.

## 4. Product cards and modal

`ProductCard` displays a preview and embeds `AddToCart`. Clicking the card selects it in `DashBoard`, opening `ProductModal`.

The modal uses a selected `ProductPreview` and provides a continuation action. `handleContinueShopping` navigates to `/product/${selectedProduct._id}` and clears the modal selection.

The modal is a preview, not the source of the full product detail record. `ProductDetails.tsx` fetches the complete product separately by route id.

## 5. Product detail route

`ProductDetails` reads `id` from `useParams()`, dispatches `fetchProductById(id)`, and selects `selectedProduct`, `detailsStatus`, and `error`. The thunk GETs `/api/products/:id` and returns `data.product`. The effect clears selected product on cleanup or route id change.

When a product is loaded, the page renders `AddToCart` with the detail product.

## 6. Cart state and actions

Cart state is global because it is needed by the header, product cards/detail page, cart page and checkout journey.

`AppLayout` dispatches `fetchCart()` on mount. Cart thunks call:
- GET `/api/cart`
- POST `/api/cart/add` with `{ productId }`
- PATCH `/api/cart/update` with `{ productId, action: "increase" | "decrease" }`
- DELETE `/api/cart/remove` with `{ productId }`
- DELETE `/api/cart`

Every successful operation returns `data.cart` and the reducer replaces the Redux cart. This keeps the server response authoritative rather than independently calculating cart mutations in the browser.

`AddToCart` checks whether its product exists in `cart.items`:
- Quantity zero: show “Add to Cart”.
- Quantity greater than zero: show decrement/current quantity/increment controls.

`Cart.tsx` renders each cart item, allows quantity changes, removes individual items and clears the entire cart. It calculates:
- `totalItems = sum(item.quantity)`
- `totalPrice = sum(item.product.price * item.quantity)`

These are derived during render, not stored separately in Redux, avoiding duplicated totals that could drift from cart contents.

## 7. Checkout and order-success behavior

`CheckOut.tsx` selects `auth.user` and `cart`. It passes the user through `getDeliveryProfileStatus`.

Required delivery fields are address, phone, city, state and pincode. If any are missing, it renders `ProfileCompletion`, which lists completed/missing fields and links to `/profile`.

When the profile is complete, the checkout page shows order details and a COD confirmation action. The action navigates to `/order-success`.

`OrderSuccess.tsx` shows a confirmation-style page; its Continue Shopping handler dispatches `clearCart()` and then navigates to `/home`. In the supplied frontend source, there is no order-create thunk or POST `/api/orders` call. Therefore the current sequence is a checkout confirmation UI followed by cart clearing; do not describe it as a persisted order transaction unless a backend order endpoint is added elsewhere.

## 8. End-to-end flow

```mermaid
flowchart TD
  A[Home] --> B[SearchBar: controlled query]
  B --> C{Query empty?}
  C -->|Yes| D[fetchProducts]
  C -->|No| E[400ms debounce then searchProducts]
  D --> F[products state]
  E --> G[searchResults state]
  F --> H[DashBoard filter/sort]
  G --> H
  H --> I[ProductCard]
  I --> J[ProductModal]
  J --> K["/product/:id"]
  K --> L[fetchProductById]
  I --> M[AddToCart]
  L --> M
  M --> N[cart API + cart Redux]
  N --> O[Cart page]
  O --> P[Checkout]
  P --> Q{Profile complete?}
  Q -->|No| R[ProfileCompletion -> Profile]
  Q -->|Yes| S[COD confirmation UI]
  S --> T[OrderSuccess]
  T --> U[clearCart]
```

## 9. Practical improvements

- Cancel stale search requests or ignore stale request IDs.
- Avoid refetching the full catalogue on every empty-search transition if it is already loaded and current.
- Add explicit empty/error/loading states for cart; currently `Cart` shows “Loading your cart...” whenever `cart` is null, even if the fetch failed.
- Add a real order-create API call before showing success and clearing the cart.
- If checkout must be reliable, calculate/validate totals on the backend; frontend totals are display values and must not be trusted for payment/order persistence.
