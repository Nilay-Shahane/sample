# Technical Viva Preparation — Samaan Frontend

This guide is grounded in the supplied implementation. Answers are written in a first-person style so they can be practiced aloud. Where the code has a limitation, the answer states it rather than pretending the feature is more complete than it is.

## 1. React fundamentals and component architecture

### Q1. What is React, and why did you use it?
**Answer:** React is a JavaScript library for building user interfaces from components. I used it to split the store into route-level pages and reusable UI components. For example, `Home` composes `SearchBar` and `DashBoard`, while `AppLayout` provides the shared header/sidebar around authenticated pages.

**In my code:** `src/main.tsx`, `src/App.tsx`, `src/pages/Home.tsx`, `src/pages/AppLayout.tsx`.

**Follow-ups:** What is reconciliation? What is the virtual DOM? What causes a component to render?

### Q2. What is the difference between a page, component and layout in this project?
**Answer:** A page is a route-level screen, such as `Cart` or `Profile`. A component is a reusable or focused UI unit, such as `AddToCart` or `ProductCard`. A layout provides shared structure around nested pages; `AppLayout` renders the header, sidebar and an `Outlet`.

**In my code:** `src/pages/`, `src/components/`, `src/pages/AppLayout.tsx`.

**Follow-ups:** Why not put the header in every page? What does `Outlet` render?

### Q3. How does data move from a parent to a child?
**Answer:** Through props. `Home` owns the search text and passes `search` and `setSearch` to `SearchBar` and `DashBoard`. The child calls the callback to request a change; the parent updates state and passes the new value down.

**In my code:** `src/pages/Home.tsx`, `src/components/SearchBar.tsx`, `src/components/DashBoard.tsx`.

**Follow-ups:** What is prop drilling? When would Context or Redux be justified?

### Q4. What is controlled input?
**Answer:** A controlled input gets its value from React state and reports changes through `onChange`. The `SearchBar` input uses `value={search}` and `onChange` calls `setSearch`. This makes React state the source of truth.

**In my code:** `src/components/SearchBar.tsx`; signup fields in `src/pages/SignUp.tsx`.

**Follow-ups:** What is an uncontrolled input? Why use controlled fields for validation?

### Q5. Why is `useState` used in `DashBoard`?
**Answer:** The selected product, category, price range, minimum rating and sort choice are temporary UI state local to the dashboard. They do not need to be shared across unrelated routes, so local state is simpler than Redux.

**In my code:** `src/components/DashBoard.tsx`.

**Follow-ups:** Which state belongs in Redux? Why is the cart not local?

## 2. React hooks

### Q6. Explain `useEffect` with an example.
**Answer:** `useEffect` runs side effects after rendering and can return cleanup logic. In `SearchBar`, it schedules a 400 ms timeout when the query changes and clears the previous timeout during cleanup. In `AppLayout`, it fetches the cart when the layout mounts.

**In my code:** `src/components/SearchBar.tsx`, `src/pages/AppLayout.tsx`.

**Follow-ups:** What does the dependency array do? What happens with an empty array? Why must effects clean up subscriptions/timers?

### Q7. Why use `useMemo` in the dashboard?
**Answer:** The filtered and sorted product list is derived from products, search results and filter values. `useMemo` recalculates it only when those dependencies change. The category list is also derived and memoized. This is a reasonable optimization for repeated filtering, although I would not add memoization everywhere without measuring.

**In my code:** `src/components/DashBoard.tsx`.

**Follow-ups:** Does `useMemo` guarantee faster code? What is the difference between `useMemo` and `useCallback`?

### Q8. What is the purpose of effect cleanup in the search bar?
**Answer:** When the search value changes before 400 ms, cleanup clears the previous timeout so that only the latest scheduled debounce callback runs. It does not cancel a fetch that has already started, so a stale-response race is still possible.

**In my code:** `src/components/SearchBar.tsx`.

**Follow-ups:** How would you cancel an in-flight request? How can Redux Toolkit's thunk signal help?

## 3. Routing

### Q9. How is routing implemented?
**Answer:** `App.tsx` uses `BrowserRouter`, `Routes` and `Route`. It declares the public landing page, auth pages, a protected nested route group, the shared app layout and a catch-all route.

**In my code:** `src/App.tsx`.

**Follow-ups:** What is SPA routing? What is the role of browser history?

### Q10. What is the difference between `Navigate` and `useNavigate`?
**Answer:** `Navigate` is a component used declaratively during render, such as the redirect in `ProtectedLayout`. `useNavigate` is a hook that returns a function for imperative navigation after an event or async operation, such as after login or logout.

**In my code:** `src/components/ProtectedLayout.tsx`, `src/pages/Login.tsx`, `src/components/LogoutButton.tsx`.

**Follow-ups:** Why use `replace: true` for a login redirect? What happens to browser history?

### Q11. How does `/product/:id` work?
**Answer:** `:id` is a dynamic route segment. `ProductDetails` calls `useParams()` to read it, then dispatches `fetchProductById(id)` to retrieve the full product record.

**In my code:** `src/App.tsx`, `src/pages/ProductDetails.tsx`.

**Follow-ups:** What if `id` is undefined? How should an invalid ID be handled?

### Q12. What does `Outlet` do?
**Answer:** It renders the matching child route inside a parent route element. `AuthInitializer`, `ProtectedLayout` and `AppLayout` each use it to wrap nested pages without repeating the wrapper UI.

**In my code:** `src/components/AuthInitializer.tsx`, `src/components/ProtectedLayout.tsx`, `src/pages/AppLayout.tsx`.

**Follow-ups:** How would you add another page under the shared shell?

## 4. Redux Toolkit

### Q13. Why Redux Toolkit instead of Context API?
**Answer:** I use Redux Toolkit for state that is shared across multiple routes and needs asynchronous server operations: auth, products and cart. Redux Toolkit gives a predictable store, generated action creators, reducers and `createAsyncThunk` lifecycle actions. Context could work for a small amount of simple state, but I would otherwise need to build more request/status/error handling manually. I still keep local form and filter state in React.

**In my code:** `src/app/store.ts`, `src/features/authSlice.ts`, `src/features/productSlice.ts`, `src/features/cartSlice.ts`.

**Follow-ups:** What are the disadvantages of Redux? When would Context be enough? What is a selector?

### Q14. What is a slice?
**Answer:** A slice groups a feature's initial state, reducers and generated actions. For example, `uiSlice` contains sidebar/theme state and `productSlice` contains catalogue, search and selected-product state.

**In my code:** `src/features/`.

**Follow-ups:** What does `createSlice` generate? What is `extraReducers` used for?

### Q15. Why use `createAsyncThunk`?
**Answer:** It standardizes async request lifecycles. When I dispatch `fetchProducts`, Redux Toolkit creates pending, fulfilled and rejected actions. I handle those in `extraReducers` to update loading status, data and errors without writing those action types manually.

**In my code:** `src/features/productSlice.ts`, `src/features/cartSlice.ts`, `src/features/authSlice.ts`.

**Follow-ups:** How does `rejectWithValue` differ from throwing an Error? How does `.unwrap()` work?

### Q16. Explain pending, fulfilled and rejected.
**Answer:** Pending means the request started; fulfilled means the payload creator resolved; rejected means it threw or was rejected. In my product slice, pending sets `productsStatus` to loading, fulfilled stores the product list and rejected sets failed plus an error message.

**In my code:** `src/features/productSlice.ts`.

**Follow-ups:** What if the server returns HTTP 400? Does fetch reject automatically? (No: check `response.ok`.)

### Q17. Why is cart state global?
**Answer:** The same cart is displayed and changed from product cards, product details, the header, cart page and checkout. Keeping it in one Redux slice means every part reads a consistent server-backed cart. If each component had local cart state, those copies could become inconsistent.

**In my code:** `src/features/cartSlice.ts`, `src/components/cart/AddToCart.tsx`, `src/components/Header.tsx`, `src/pages/Cart.tsx`.

**Follow-ups:** Why not store total price in Redux? (It is derived from cart items.) How do you avoid stale cart state?

### Q18. How does an action update the UI?
**Answer:** A component dispatches an action or thunk. Redux Toolkit runs the reducer for the action; for a thunk, pending/fulfilled/rejected actions are dispatched around the async work. The reducer updates the store immutably through Immer. Components subscribed with `useSelector` receive the new selected state and React re-renders them.

**In my code:** `src/app/store.ts`, any slice and a component such as `AddToCart`.

**Follow-ups:** What is Immer? Why should reducers be pure?

### Q19. What is the difference between `useDispatch` and `useSelector`?
**Answer:** `useDispatch` gives me the store dispatch function to send actions. `useSelector` reads a value from the Redux state and subscribes the component to changes in that selected value.

**In my code:** `src/pages/Cart.tsx`, `src/components/Header.tsx`.

**Follow-ups:** What can cause unnecessary selector-driven re-renders?

## 5. API integration and error handling

### Q20. How does the frontend call the backend?
**Answer:** The feature thunks use native `fetch`. For JSON requests, I set the content type and stringify the request body. I parse the JSON response, check `response.ok`, throw an error if the request failed, and return the relevant payload for the fulfilled reducer.

**In my code:** `src/features/authSlice.ts`, `src/features/productSlice.ts`, `src/features/cartSlice.ts`.

**Follow-ups:** Why check `response.ok`? Does fetch throw for 404? How do you handle network errors?

### Q21. What happens if an API request fails?
**Answer:** The thunk throws an error, so Redux Toolkit dispatches a rejected action. The slice stores the error and updates the status. Components can read the error or use `.unwrap()` inside `try/catch` to show a toast. One limitation is that several slices share one error field across multiple request types.

**In my code:** `src/features/cartSlice.ts`, `src/pages/Cart.tsx`, `src/components/cart/AddToCart.tsx`.

**Follow-ups:** How would you distinguish validation errors from server errors? How would you retry?

### Q22. What happens if requests finish out of order?
**Answer:** In the current search implementation, an older request can finish after a newer one and overwrite the search results because the code does not cancel in-flight requests or check request IDs. I would pass `thunkAPI.signal` to fetch and/or compare the active request ID before applying the result.

**In my code:** `src/components/SearchBar.tsx`, `src/features/productSlice.ts`.

**Follow-ups:** What is race condition? What is AbortController? Why does clearing a debounce timeout not cancel a request already sent?

## 6. Authentication and cookies

### Q23. How does authentication persist after refresh?
**Answer:** The backend issues a session cookie during login/signup. The browser stores and sends eligible cookies. After refresh, Redux starts with its initial state, so `AuthInitializer` dispatches `checkAuth`, which calls `/api/auth/getMe` with `credentials: "include"`. If the session is valid, the returned user is put back into Redux.

**In my code:** `src/components/AuthInitializer.tsx`, `src/features/authSlice.ts`, `src/components/ProtectedLayout.tsx`.

**Follow-ups:** Why HTTP-only? Can JavaScript read it? What is the difference between a cookie session and a JWT stored in localStorage?

### Q24. Why use `credentials: "include"`?
**Answer:** The frontend and backend run on different origins in local development, and the app relies on a session cookie. `credentials: "include"` tells fetch to include eligible cookies in cross-origin requests and accept eligible credentialed responses. The backend must also configure CORS for the exact frontend origin and allow credentials.

**In my code:** Auth and cart thunks in `src/features/authSlice.ts` and `src/features/cartSlice.ts`.

**Follow-ups:** Why is `Access-Control-Allow-Origin: *` incompatible with credentialed requests? What do SameSite and Secure mean?

### Q25. What is the difference between `AuthInitializer` and `ProtectedLayout`?
**Answer:** `AuthInitializer` starts the session check. `ProtectedLayout` makes the access decision: wait while checking, redirect if unauthenticated, or render the nested page if authenticated.

**In my code:** `src/components/AuthInitializer.tsx`, `src/components/ProtectedLayout.tsx`.

**Follow-ups:** Is a React route guard security? (No; backend authorization is mandatory.)

### Q26. What happens when a user logs out?
**Answer:** `LogoutButton` dispatches `logoutUser`, which POSTs `/api/auth/logout` with credentials. On success, the auth reducer clears the user and authenticated flag, then the component navigates to `/login`.

**In my code:** `src/components/LogoutButton.tsx`, `src/features/authSlice.ts`.

**Follow-ups:** What must the backend do? What if the logout request fails?

## 7. Products, cart and checkout

### Q27. How is search debounced?
**Answer:** A `useEffect` schedules a 400 ms timeout whenever the controlled query changes. Cleanup clears the previous timeout. When the timeout fires, it dispatches search or reloads the catalogue if the query is empty.

**In my code:** `src/components/SearchBar.tsx`.

**Follow-ups:** Why 400 ms? What is the difference between debounce and throttle?

### Q28. Why are filters local rather than in Redux?
**Answer:** Category, price, rating and sorting are temporary dashboard presentation choices. They do not need to be shared across routes, so local state keeps the Redux store focused on shared/server-backed data.

**In my code:** `src/components/DashBoard.tsx`, `src/components/dashboard/ProductFilters.tsx`.

**Follow-ups:** When would server-side filtering be better?

### Q29. How is the cart total calculated?
**Answer:** `Cart.tsx` reduces the cart items. Total quantity is the sum of quantities, and total price is the sum of product price multiplied by quantity. I derive these values rather than storing them separately, so they cannot drift from the cart item data in Redux.

**In my code:** `src/pages/Cart.tsx`.

**Follow-ups:** Should the backend trust this total? (No; it must calculate/validate order prices itself.)

### Q30. Is checkout fully implemented?
**Answer:** The frontend checks whether the profile has address, phone, city, state and pincode. If fields are missing, it sends the user to complete the profile. If complete, it shows the COD confirmation UI and navigates to the order-success page. In this source snapshot there is no order-creation API call; `OrderSuccess` clears the cart when Continue Shopping is selected. So I describe it as a frontend checkout/confirmation flow, not a persisted order transaction.

**In my code:** `src/pages/CheckOut.tsx`, `src/components/checkout/ProfileUtils.tsx`, `src/pages/OrderSuccess.tsx`.

**Follow-ups:** What endpoint would you add? How would you prevent duplicate orders? Why must price be recalculated on the server?

## 8. TypeScript

### Q31. Why define `ProductPreview` and `Product` separately?
**Answer:** Product cards and lists need a smaller summary model, while the detail page needs description, brand, review count and tags. `Product` extends `ProductPreview`, so the shared fields are not duplicated.

**In my code:** `src/types/product.ts`.

**Follow-ups:** What is interface extension? What is optional property syntax?

### Q32. What are `RootState` and `AppDispatch`?
**Answer:** They are inferred from the configured Redux store. `RootState` is the return type of `store.getState`; `AppDispatch` is the type of `store.dispatch`. They give selectors and dispatch calls the correct types.

**In my code:** `src/app/store.ts`.

**Follow-ups:** Why infer instead of manually defining the entire state type?

### Q33. Does `data.products as Product[]` validate API data?
**Answer:** No. It is a TypeScript assertion and only tells the compiler how I intend to use the value. It does not check the JSON at runtime. A response interface improves compile-time clarity, while runtime validation is needed if I must verify untrusted payload structure.

**In my code:** `src/features/productSlice.ts`.

**Follow-ups:** What is the difference between compile-time and runtime validation?

## 9. Tailwind, UI and performance

### Q34. Why Tailwind CSS?
**Answer:** Tailwind lets me compose responsive styles close to the JSX using utility classes. It makes breakpoint behavior visible in the component and avoids creating a separate CSS class for every small layout. Global base styles and tokens remain in `index.css`.

**In my code:** `src/index.css`, `src/pages/AppLayout.tsx`, `src/components/dashboard/ProductCard.tsx`.

**Follow-ups:** How do `sm:`, `md:`, `lg:` work? How do you avoid very long class strings?

### Q35. How did you make the layout responsive?
**Answer:** I use responsive utility prefixes. The product grid changes column count at `sm`, `lg` and `xl`; the cart summary becomes a second column at `lg`; the profile form becomes two columns at `sm`; and the sidebar becomes a mobile overlay but a sticky desktop column.

**In my code:** `src/components/DashBoard.tsx`, `src/pages/Cart.tsx`, `src/pages/Profile.tsx`, `src/pages/AppLayout.tsx`.

**Follow-ups:** How would you test mobile overflow? What is mobile-first styling?

### Q36. What performance optimizations are present?
**Answer:** Search debounce reduces how often search requests are sent. `useMemo` avoids recomputing the dashboard's filtered/sorted list and categories unless dependencies change. The app uses Redux to share data rather than fetching the same cart separately in every component. There is no route-level lazy loading in the current source.

**In my code:** `src/components/SearchBar.tsx`, `src/components/DashBoard.tsx`, `src/pages/AppLayout.tsx`.

**Follow-ups:** How would you measure performance? When is memoization harmful?

### Q37. What would you improve first?
**Answer:** I would first make checkout create a real backend order before showing success, prevent stale search responses from overwriting new results, and improve keyboard accessibility for the clickable product card and modal. Then I would improve cart error states and remove unused starter/demo code.

**In my code:** `src/pages/CheckOut.tsx`, `src/pages/OrderSuccess.tsx`, `src/components/SearchBar.tsx`, `src/components/dashboard/ProductCard.tsx`, `src/components/dashboard/ProductModal.tsx`.

**Follow-ups:** Why prioritize correctness and accessibility over adding more abstractions?

## 10. File demonstration checklist

| Viva topic | Open this file |
|---|---|
| App bootstrap | `src/main.tsx` |
| Route tree | `src/App.tsx` |
| Store | `src/app/store.ts` |
| Auth lifecycle | `src/features/authSlice.ts` |
| Auth restoration | `src/components/AuthInitializer.tsx` |
| Route guard | `src/components/ProtectedLayout.tsx` |
| Shared shell | `src/pages/AppLayout.tsx` |
| Product state/thunks | `src/features/productSlice.ts` |
| Search debounce | `src/components/SearchBar.tsx` |
| Dashboard filtering | `src/components/DashBoard.tsx` |
| Cart state/thunks | `src/features/cartSlice.ts` |
| Cart UI/totals | `src/pages/Cart.tsx` |
| Product route parameter | `src/pages/ProductDetails.tsx` |
| Delivery profile validation | `src/components/checkout/ProfileUtils.tsx` |
| Profile update | `src/pages/Profile.tsx` |
| Tailwind/global CSS | `src/index.css` |
| Shared domain types | `src/types/` |

## 11. Final 60-second architecture answer

> “Samaan is a React and TypeScript single-page store. The entry point mounts the app under Redux Provider, and React Router defines a public landing page, auth screens and a protected shopping shell. The shell uses a sidebar, header and nested Outlet. Redux Toolkit manages shared auth, product and cart data. Async thunks call the backend through fetch and reducers handle pending, fulfilled and rejected states. The product dashboard combines server data with local search/filter/sort UI state; search is debounced by 400 milliseconds. The cart is shared globally and its totals are derived from the server-returned items. Authentication uses a session-cookie approach: credentials are included in requests and `checkAuth` restores the user after refresh. Checkout validates delivery profile completeness and presents a COD confirmation flow; a backend order-creation request is the main missing step in this frontend snapshot.”
