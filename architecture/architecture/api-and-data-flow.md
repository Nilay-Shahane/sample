# API Integration and Data Flow

## 1. Communication approach

The frontend uses the browser's native `fetch` API. No Axios dependency or centralized API client is used in the supplied source. Requests are written directly in Redux thunks and one landing-page component.

Main backend base URL in the source: `http://localhost:5000`.

Other local origins:
- `http://localhost:4000/trending` in `TrendingProducts.tsx`.
- `http://localhost:3000/users` in `mainSlice.ts`, served by the package script `json-server data.json --port 3000`.

The URLs are hardcoded. This means a production deployment would need environment-based configuration and likely a shared API helper.

## 2. Endpoint map

| Feature | Request | Method | Body/query | Credentials |
|---|---|---|---|---|
| Restore session | `/api/auth/getMe` | GET | — | `include` |
| Signup | `/api/auth/signup` | POST | JSON signup credentials | `include` |
| Login | `/api/auth/login` | POST | JSON login credentials | `include` |
| Logout | `/api/auth/logout` | POST | — | `include` |
| Update profile | `/api/auth/me` | PATCH | JSON profile fields | `include` |
| Product list | `/api/products` | GET | — | Not specified |
| Product detail | `/api/products/:id` | GET | id in path | Not specified |
| Product search | `/api/products/search?search=...` | GET | encoded search query | Not specified |
| Get cart | `/api/cart` | GET | — | `include` |
| Add cart item | `/api/cart/add` | POST | `{ productId }` | `include` |
| Update quantity | `/api/cart/update` | PATCH | `{ productId, action }` | `include` |
| Remove cart item | `/api/cart/remove` | DELETE | `{ productId }` | `include` |
| Clear cart | `/api/cart` | DELETE | — | `include` |
| Trending products | `:4000/trending` | GET | — | Not specified |
| Demo users | `:3000/users` | GET | — | Not specified |
| Search demo users | `:3000/users?name:contains=...` | GET | query string | Not specified |

## 3. Request/response handling pattern

Most Redux thunks follow this pattern:

1. Call `fetch(url, options)`.
2. For requests with a JSON body, set `Content-Type: application/json` and `JSON.stringify(input)`.
3. Parse `await response.json()`.
4. Check `response.ok`.
5. If not OK, throw `new Error(data.message || fallbackMessage)`.
6. Return the relevant response property, which becomes the fulfilled action payload.

The thunks generally trust the response shape using TypeScript casts such as `data.cart as Cart` or `data.products as ProductPreview[]`. These casts do not validate runtime JSON.

## 4. Authentication and cookie credentials

Auth and cart requests use `credentials: "include"`. This asks the browser to include eligible cookies on cross-origin requests and to respect eligible `Set-Cookie` responses. It is necessary for the session-cookie approach used by this app.

For cross-origin cookie sessions, backend CORS must allow the exact frontend origin and credentials; wildcard `Access-Control-Allow-Origin: *` is not compatible with credentialed browser requests. Cookie `SameSite`, `Secure`, domain and path settings must also match the deployment topology. Those server settings are outside this ZIP.

Product requests do not include credentials in the current code. That is fine if the product endpoints are public; if the backend requires a session, the requests would need the same credential option.

## 5. Actual request traces

### Product list
`Home` renders `DashBoard`. `DashBoard` checks `productsStatus`; if it is `idle`, it dispatches `fetchProducts()`. The thunk GETs `/api/products`, parses JSON, checks status, returns `data.products`, and `productSlice` stores it in `products`. `DashBoard` reads the list with `useSelector`.

### Product search
`Home` owns the search text and passes it to `SearchBar`. `SearchBar` waits 400 ms after the latest input change, then dispatches `searchProducts(search.trim())`; empty search clears search results and dispatches `fetchProducts()`. The thunk URL-encodes the search term and returns `data.products`. `DashBoard` uses `searchResults` whenever `search.trim()` is truthy.

### Product detail
`ProductDetails` reads `id` from `useParams`, dispatches `fetchProductById(id)`, and selects `selectedProduct` and `detailsStatus`. On route id change/unmount, it dispatches `clearSelectedProduct()`.

### Cart
`AppLayout` dispatches `fetchCart()` on mount. Add, update, remove and clear actions send requests with credentials and replace the Redux cart with `data.cart` on success. Cart UI and header count are derived from the shared cart state.

### Trending section
`TrendingProducts` uses a local `useEffect` and local `products/loading/error` state to GET `http://localhost:4000/trending`. It does not use the Redux product slice or the main API origin.

## 6. Error handling

Redux thunks throw an `Error` when `response.ok` is false. `createAsyncThunk` converts that into a rejected action. The slice records `action.error.message`. UI handlers commonly use `.unwrap()` and `try/catch` to show a toast.

Limitations observed:
- Many thunks call `response.json()` before checking `response.ok`; a non-JSON error response can fail during parsing and produce a parsing error instead of the server's message.
- The code does not share a common parser or error normalizer.
- Product slice uses one shared `error` string across list, detail and search operations.
- Some components display the error inline; some show a toast; `AuthInitializer` logs failed session restoration and may show a toast outside login/signup.
- `TrendingProducts` has its own local error handling.
- Network failures are caught by async thunk rejection or the local trending `catch`, but there is no centralized retry/timeout behavior.

## 7. Types and trust boundary

Types in `src/types/` describe expected shapes:
- `User`, credential types.
- `ProductPreview`, `Product`.
- `CartItem`, `Cart`, `CartResponse`, `QuantityAction`.

The code's `as` assertions are compile-time promises only. For example, `return data.cart as Cart` does not check that the server actually returned an object with `items`. Runtime validation could be added at a boundary, but avoid introducing a complex validation framework unless the project requirements justify it.

## 8. Improvements appropriate to this project

1. Add a small `VITE_API_BASE_URL` setting and use it for port 5000 calls.
2. Add a small helper for JSON parsing and consistent error messages.
3. Keep `credentials: "include"` consistent for endpoints that rely on session auth.
4. Remove noisy `console.log` calls before production.
5. Consider aborting stale search requests or using thunk request IDs to prevent older results replacing newer results.
6. Decide whether trending data belongs to the same backend; if so, consolidate its base URL/configuration.
