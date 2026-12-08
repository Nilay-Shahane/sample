# Routing and Navigation

## 1. Router setup

`src/App.tsx` wraps the application in `BrowserRouter` and declares routes with `Routes` and `Route`. `main.tsx` does not create the router; it mounts `App`, and `App` owns the router.

## 2. Route table

| URL | Element | Access/layout |
|---|---|---|
| `/` | `LandingPage` | Public; outside `AuthInitializer`. |
| `/login` | `Login` | Inside `AuthInitializer`; not inside `ProtectedLayout`. |
| `/signup` | `SignUp` | Inside `AuthInitializer`; not inside `ProtectedLayout`. |
| `/home` | `Home` | Auth check + `ProtectedLayout` + `AppLayout`. |
| `/about` | `About` | Auth check + protected shell. |
| `/contact` | `Contact` | Auth check + protected shell. |
| `/profile` | `Profile` | Auth check + protected shell. |
| `/product/:id` | `ProductDetails` | Auth check + protected shell; dynamic segment. |
| `/cart` | `Cart` | Auth check + protected shell. |
| `/checkout` | `CheckOut` | Auth check + protected shell. |
| `/order-success` | `OrderSuccess` | Auth check + protected shell. |
| `*` | `NotFound` | Catch-all outside `AuthInitializer`. |

The `/` landing page and catch-all are public in the current route tree. The auth wrapper encloses login/signup as well as protected routes, so it checks the session on auth pages too.

## 3. Nested route structure

```mermaid
flowchart TD
  Browser[BrowserRouter]
  Browser --> Landing["/ : LandingPage"]
  Browser --> Init["AuthInitializer"]
  Init --> Login["/login : Login"]
  Init --> Signup["/signup : SignUp"]
  Init --> Guard["ProtectedLayout"]
  Guard --> Layout["AppLayout"]
  Layout --> Home["/home"]
  Layout --> About["/about"]
  Layout --> Contact["/contact"]
  Layout --> Profile["/profile"]
  Layout --> Product["/product/:id"]
  Layout --> Cart["/cart"]
  Layout --> Checkout["/checkout"]
  Layout --> Success["/order-success"]
  Browser --> NotFound["* : NotFound"]
```

`Outlet` is the nested-route placeholder:
- `AuthInitializer` returns `Outlet` after starting `checkAuth`.
- `ProtectedLayout` returns `Outlet` only if authentication has been checked and the user is authenticated.
- `AppLayout` returns `Outlet` inside the shared application shell.

## 4. Authentication guard behavior

`ProtectedLayout.tsx` selects `isAuthenticated` and `isCheckingAuth`.

1. If `isCheckingAuth` is true, it renders `Checking auth...`.
2. If auth check has finished and `isAuthenticated` is false, it returns `<Navigate to="/login" replace />`.
3. Otherwise it renders its nested routes with `<Outlet />`.

This avoids rendering the protected page before the initial session check completes, assuming `AuthInitializer` has been allowed to dispatch the check.

`AuthInitializer.tsx` dispatches `checkAuth()` in `useEffect`. It derives `isAuthPage` from the current path and includes it in the effect dependencies. The effect can run again when navigation changes between an auth page and a non-auth page because `isAuthPage` changes; moving between `/login` and `/signup` keeps it `true` and does not by itself change that dependency.

## 5. Navigation APIs used

- `useNavigate`: imperative navigation after successful login/signup/logout, from product modal to product details, from cart to checkout, and from checkout back to profile or order-success.
- `useParams`: `ProductDetails` reads the dynamic `id` from `/product/:id`.
- `NavLink`: `Navbar` creates sidebar links and can apply active styling based on the current route.
- `Link`: used for declarative links in landing/auth/static content.
- `Navigate`: used by `ProtectedLayout` for redirecting unauthenticated users.
- `Outlet`: used by the nested wrappers/layout.

## 6. Important navigation flows

### Login
`Login` dispatches `loginUser`, unwraps the result, and navigates to `/home`. It also has an effect that navigates to `/home` when `isAuthenticated` becomes true.

### Signup
`SignUp` dispatches `signupUser`, unwraps the user, and navigates to `/home`. It similarly reacts to `isAuthenticated`.

### Logout
`LogoutButton` dispatches `logoutUser`; on success it navigates to `/login` with `replace: true`.

### Product preview to detail page
`DashBoard` stores a selected preview locally. `ProductModal` calls `handleContinueShopping`, which navigates to `/product/${selectedProduct._id}` and closes the modal.

### Cart to checkout
`Cart` navigates to `/checkout`. `CheckOut` may direct the user to `/profile` if delivery fields are missing. Otherwise its confirmation action navigates to `/order-success`.

## 7. Viva notes and caveats

- A nested route does not automatically mean protected; protection comes from being nested beneath `ProtectedLayout`.
- `/` is currently public, even if the landing page has links into the app.
- `NotFound` is also outside the auth wrapper.
- `AuthInitializer` is an initializer, not the guard itself. `ProtectedLayout` makes the allow/redirect decision.
- A frontend guard improves navigation UX but is not authorization security. The backend must enforce session checks on protected API endpoints.
