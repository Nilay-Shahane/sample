# Authentication Flow

## 1. Authentication architecture

The frontend stores the current user in Redux (`authSlice`) and relies on a backend-managed session cookie. Auth requests include `credentials: "include"`. The frontend does not store a bearer token in localStorage or sessionStorage in the inspected code.

The browser manages the cookie. If the backend marks it HTTP-only, frontend JavaScript cannot read its value; the frontend simply sends it with eligible requests.

## 2. Auth state

`authSlice` in `src/features/authSlice.ts` defines:

- `user: User | null`
- `isAuthenticated: boolean`
- `status: "idle" | "loading" | "succeeded" | "failed"`
- `isCheckingAuth: boolean`
- `error: string | null`

Initial `isCheckingAuth` is `true`, allowing the route guard to wait for session restoration.

## 3. Signup flow

1. User enters name, email, password and confirmation in `SignUp.tsx`.
2. Local validation checks required fields, email format, password minimum length and matching confirmation.
3. `handleSignup` dispatches `signupUser({ name, email, password })`.
4. The thunk POSTs JSON to `/api/auth/signup` with `credentials: "include"`.
5. On success, it returns `data.user`.
6. `signupUser.fulfilled` stores the user and sets `isAuthenticated = true`.
7. The page shows a welcome toast and navigates to `/home`.

The frontend sends only name/email/password. Delivery address fields are collected later in Profile.

## 4. Login flow

1. `Login.tsx` captures email/password and performs client-side validation.
2. It dispatches `loginUser({ email, password })`.
3. The thunk POSTs to `/api/auth/login`, sends JSON and includes cookies.
4. The backend is expected to validate credentials and issue/update the session cookie.
5. The thunk returns `data.user`.
6. `loginUser.fulfilled` stores the user and sets `isAuthenticated = true`.
7. The login handler and the page's auth-state effect navigate to `/home`.

The exact password hashing, session regeneration, cookie flags and persistence store are backend responsibilities and cannot be confirmed from this frontend ZIP.

## 5. Refresh/session restoration flow

On routes nested under `AuthInitializer`, the component dispatches `checkAuth()` from `useEffect`. The thunk GETs `/api/auth/getMe` with `credentials: "include"`.

- If the server recognizes the session, `checkAuth.fulfilled` sets `user`, `isAuthenticated = true`, `isCheckingAuth = false`.
- If the request fails, `checkAuth.rejected` clears user/auth state and sets `isCheckingAuth = false`.
- `ProtectedLayout` waits while `isCheckingAuth` is true. Afterward it either renders the nested route or redirects to `/login`.

The cookie is what lets the backend recognize the browser after refresh; Redux is repopulated by the `/getMe` response.

## 6. Logout flow

1. `LogoutButton` dispatches `logoutUser()`.
2. The thunk POSTs `/api/auth/logout` with credentials.
3. On success, `logoutUser.fulfilled` clears `user`, sets `isAuthenticated = false`, returns status to idle and ends the checking state.
4. `LogoutButton` shows a toast and navigates to `/login` using `replace: true`.

The backend should invalidate/destroy the server session and clear the cookie. That behavior is expected by the UI but is not visible in this frontend source.

## 7. Profile update

`Profile.tsx` initializes local form state from the current Redux `user`. On submit it dispatches `updateProfile(formData)`. The thunk PATCHes `/api/auth/me` with JSON and credentials. On success, the returned `data.user` replaces `auth.user`.

The profile form includes name, email, phone, address, city, state and pincode. Delivery profile completeness is checked by `ProfileUtils.tsx`, which requires address, phone, city, state and pincode.

## 8. Protected access without login

When a user visits a protected route:
1. `AuthInitializer` requests `/api/auth/getMe`.
2. `ProtectedLayout` displays “Checking auth...” while the request is unresolved.
3. If no valid session is returned, the rejected reducer marks the user unauthenticated.
4. `ProtectedLayout` redirects to `/login` with `replace`.
5. Backend API endpoints must independently reject unauthenticated requests; hiding a route in React is not a security boundary.

## 9. Sequence diagrams

### Login

```mermaid
sequenceDiagram
  actor User
  participant Page as Login.tsx
  participant Redux as authSlice
  participant API as Backend
  User->>Page: Submit email/password
  Page->>Redux: dispatch(loginUser(credentials))
  Redux->>API: POST /api/auth/login + credentials
  API-->>Redux: Set-Cookie + user JSON
  Redux-->>Page: fulfilled(user)
  Page->>Page: toast success + navigate('/home')
```

### Refresh

```mermaid
sequenceDiagram
  actor User
  participant Router
  participant Init as AuthInitializer
  participant Redux as authSlice
  participant API as Backend
  participant Guard as ProtectedLayout
  User->>Router: Reload /home
  Router->>Init: Mount route wrapper
  Init->>Redux: dispatch(checkAuth())
  Redux->>API: GET /api/auth/getMe + cookie
  API-->>Redux: userData or unauthorized
  Redux-->>Guard: isCheckingAuth=false, auth state
  alt Valid session
    Guard-->>User: Render AppLayout and Home
  else No valid session
    Guard-->>Router: Navigate('/login')
  end
```

### Logout

```mermaid
sequenceDiagram
  actor User
  participant Button as LogoutButton
  participant Redux as authSlice
  participant API as Backend
  User->>Button: Click logout
  Button->>Redux: dispatch(logoutUser())
  Redux->>API: POST /api/auth/logout + cookie
  API-->>Redux: Logout response / clear cookie
  Redux-->>Button: fulfilled
  Button->>Button: toast + navigate('/login')
```

## 10. Caveats and review points

- `AuthInitializer` wraps `/login` and `/signup` too, so those pages also trigger `checkAuth`. Its `isAuthPage` dependency can cause another check when switching between the two auth pages.
- `AuthInitializer` uses `.unwrap().catch(...)`; expected “not logged in” responses are logged, and a toast is shown only when `isAuthPage` is false.
- Login/signup pages also navigate when `isAuthenticated` becomes true, in addition to navigating after `.unwrap()`. This can create duplicate navigation calls, though React Router generally resolves to the same destination.
- `checkAuth.rejected` sets `status = "failed"` even when the visitor is simply logged out. Consider modeling “no session” as a normal unauthenticated state rather than a general failure.
- `Profile.tsx` initializes form state once from `user`. If `user` arrives after the component mounts, the form state will not automatically reinitialize. In the current route flow the guard normally waits for auth check, but this is still a state synchronization consideration.
