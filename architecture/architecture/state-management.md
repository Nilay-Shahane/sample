# Redux Toolkit and State Management

## 1. Store configuration

`src/app/store.ts` uses `configureStore` and registers five reducers:

| Root key | Reducer | Responsibility |
|---|---|---|
| `ui` | `uiSlice` | Sidebar and dark-mode flags |
| `main` | `mainSlice` | Demo users data/search |
| `auth` | `authSlice` | User and authentication lifecycle |
| `products` | `productSlice` | Product list, details and search |
| `cart` | `cartSlice` | Server-backed cart |

`RootState = ReturnType<typeof store.getState>` and `AppDispatch = typeof store.dispatch` are inferred from the actual store. Components use these types to avoid untyped selector/dispatch calls.

The app is wrapped with `<Provider store={store}>` in `src/main.tsx`.

## 2. Slice details

### `authSlice`

Initial state:
- `user: null`
- `isAuthenticated: false`
- `status: "idle"`
- `isCheckingAuth: true`
- `error: null`

Synchronous reducers:
- `logout`: clears the user/authenticated flag, returns status to idle, ends auth-check state and clears error. This action is exported but current `LogoutButton` uses the async `logoutUser` thunk.
- `errorClose`: clears `error`.

Async thunks:
- `checkAuth`
- `signupUser`
- `loginUser`
- `logoutUser`
- `updateProfile`

Fulfilled login/signup/checkAuth set the user and `isAuthenticated = true`. `checkAuth.rejected` clears user and authentication and sets `isCheckingAuth = false`. `logoutUser.fulfilled` clears auth state. Profile update replaces the user with the returned user payload.

### `productSlice`

Initial state:
- `products: []`
- `searchResults: []`
- `selectedProduct: null`
- independent `productsStatus`, `detailsStatus`, `searchStatus` set to `idle`
- `error: null`

Synchronous reducers:
- `clearSelectedProduct`: clears detail selection/status/error.
- `clearSearchResults`: clears search result list/status/error.

Thunks:
- `fetchProducts`
- `fetchProductById`
- `searchProducts`

Independent status fields are useful because loading the catalogue, fetching a detail page, and searching are different UI activities. However, all three currently share one `error` field, so one request can overwrite another request's error.

### `cartSlice`

Initial state:
- `cart: null`
- `status: "idle"`
- `error: null`

Thunks:
- `fetchCart`
- `addToCart`
- `updateCartQuantity`
- `removeFromCart`
- `clearCart`

Every successful thunk returns `data.cart`, and the corresponding fulfilled reducer replaces `state.cart`. The backend response is therefore the source of truth for the cart. All cart operations share one status flag; concurrent requests can make this status inaccurate for individual operations.

### `uiSlice`

Initial state:
- `isSidebarOpen: true`
- `isDarkMode: false`

Reducers:
- `toggleSidebar`
- `toggleTheme`

The sidebar flag is consumed by `AppLayout`, `Header`, and `Navbar`. `toggleTheme` changes Redux state, but the inspected source does not connect `isDarkMode` to a class, CSS variable, or theme provider. Do not claim dark mode is fully implemented.

### `mainSlice`

Defines local `User` and `MainState` interfaces and thunks `fetchUsers` and `searchUsers`, calling `http://localhost:3000/users`. It is registered under `state.main`, but no component imports or dispatches its actions in the supplied source. Treat it as a demo/unused feature in this version, not as the active store's user/auth system.

## 3. Async thunk lifecycle

`createAsyncThunk` generates pending, fulfilled and rejected action types around an asynchronous operation.

1. Component dispatches the thunk with input.
2. Redux Toolkit dispatches its `pending` action.
3. The payload creator executes `fetch`.
4. If it resolves, Redux Toolkit dispatches `fulfilled` with the returned payload.
5. If it throws, Redux Toolkit dispatches `rejected` with an error.
6. `extraReducers` handles those actions and updates state.
7. Components using `useSelector` receive updated state and render accordingly.

`dispatch(thunk()).unwrap()` is used by forms/action handlers to receive the fulfilled payload or throw the rejected error in the calling function.

## 4. Async thunk inventory

| Thunk | Endpoint | Method | Input | Output | State updated |
|---|---|---|---|---|---|
| `checkAuth` | `/api/auth/getMe` | GET | None | `data.userData` | `auth.user`, `isAuthenticated`, `status`, `isCheckingAuth`, `error` |
| `signupUser` | `/api/auth/signup` | POST | `SignupCredentials` | `data.user` | Auth user/status/error |
| `loginUser` | `/api/auth/login` | POST | `LoginCredentials` | `data.user` | Auth user/status/error |
| `logoutUser` | `/api/auth/logout` | POST | None | `data` | Auth user/auth flag/status/error |
| `updateProfile` | `/api/auth/me` | PATCH | `UpdateProfileCredentials` | `data.user` | Auth user/status/error |
| `fetchProducts` | `/api/products` | GET | None | `data.products` | `products`, `productsStatus`, `error` |
| `fetchProductById` | `/api/products/:id` | GET | Product id string | `data.product` | `selectedProduct`, `detailsStatus`, `error` |
| `searchProducts` | `/api/products/search?search=...` | GET | Search string | `data.products` | `searchResults`, `searchStatus`, `error` |
| `fetchCart` | `/api/cart` | GET | None | `data.cart` | `cart`, `status`, `error` |
| `addToCart` | `/api/cart/add` | POST | Product id string | `data.cart` | `cart`, `status`, `error` |
| `updateCartQuantity` | `/api/cart/update` | PATCH | `{ productId, action }` | `data.cart` | `cart`, `status`, `error` |
| `removeFromCart` | `/api/cart/remove` | DELETE | Product id string | `data.cart` | `cart`, `status`, `error` |
| `clearCart` | `/api/cart` | DELETE | None | `data.cart` | `cart`, `status`, `error` |
| `fetchUsers` | `http://localhost:3000/users` | GET | None | JSON user array | `main.userData`, `loading`, `error` |
| `searchUsers` | `http://localhost:3000/users?name:contains=...` | GET | Search string | JSON user array | `main.userData`, `loading`, `error` |

All paths above are relative to `http://localhost:5000` except the two `mainSlice` calls, whose full URL is shown.

## 5. Component-to-Redux example: add to cart

1. `ProductCard` renders `AddToCart` with a `ProductPreview`.
2. `AddToCart` selects `state.cart`.
3. If that product is absent, it dispatches `addToCart(product._id)`.
4. The thunk sends a POST request with JSON `{ productId }` and credentials.
5. On success it returns the cart from the response.
6. `cartSlice` handles `addToCart.fulfilled` and replaces `state.cart`.
7. `AddToCart`, `Header`, `Cart` and other subscribers re-render from the new cart.
8. The control now displays the quantity stepper rather than “Add to Cart”.

## 6. Design choices and improvements

- Redux is appropriate for cart and auth because those values are shared across many routes.
- Product state is shared between search/dashboard and product details.
- Filter selections and modal selection remain local because they are screen-level UI state.
- A single cart `status` flag is simple, but it disables controls broadly and is ambiguous during overlapping operations. Consider separate operation flags only if the UI needs independent concurrent behavior.
- Consider handling `checkAuth.rejected` for expected unauthenticated responses without presenting a generic auth error as a global application failure.
- `mainSlice` and its `User` type duplicate a separate concept from `authSlice`'s `User`; clarify its purpose or remove it if it is leftover demo code.
