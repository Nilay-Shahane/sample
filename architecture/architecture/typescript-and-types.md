# TypeScript and Type Design

## 1. TypeScript setup

The project uses TypeScript with `.ts` for store/slice/type modules and `.tsx` for React components. `tsconfig.json` references app and Node configurations. The build script runs `tsc -b` before `vite build`.

## 2. Shared domain types

### `src/types/user.ts`

- `User`: `_id`, `name`, `email`, and optional delivery fields (`address`, `phone`, `city`, `state`, `pincode`).
- `SignupCredentials`: `name`, `email`, `password`.
- `LoginCredentials`: `email`, `password`.
- `UpdateProfileCredentials`: name/email plus required address and delivery fields.

`User` reflects incomplete profiles by making delivery fields optional. `UpdateProfileCredentials` treats them as required for the profile update request.

### `src/types/product.ts`

- `ProductPreview`: `_id`, `name`, `price`, optional `category`, `image`, `rating`.
- `Product extends ProductPreview`: adds `description`, `brand`, `reviewsCount`, `tags`.

This is a useful lightweight/full-detail distinction. The list/card can use a preview while detail route can use the full shape.

### `src/types/cart.ts`

- `CartItem`: product preview plus quantity.
- `Cart`: `_id`, user id string, items, created/updated timestamps.
- `CartResponse`: success/message/cart response envelope.
- `QuantityAction`: `"increase" | "decrease"`.

`CartResponse` is not currently used by the cart thunks, which access `data.cart` directly.

### `src/types/checkout.ts`

`CheckoutFormData` defines name, email, phone, address, city, state and pincode. No import of this interface was found in the current source, so it appears unused in this snapshot.

## 3. Redux state types

- `RootState` is inferred from `store.getState`.
- `AppDispatch` is inferred from `store.dispatch`.
- `AuthState`, `ProductState`, `CartState`, `UIState`, and `MainState` are declared near their slices.
- Components use `useSelector((state: RootState) => ...)` and `useDispatch<AppDispatch>()`.

This avoids manually duplicating the entire root state type.

## 4. Component props

Examples:
- `SearchBarProps`: `search: string`, `setSearch: (value: string) => void`.
- `DashBoardProps`: same shared search contract.
- `AddToCartProps`: `product: ProductPreview`.
- `ProductFiltersProps`: filter values and callbacks.
- Signup field components receive values and callbacks, making them controlled by the page.

These interfaces document component contracts and catch incompatible parent-child usage.

## 5. Async thunk typing

Thunks accept typed inputs such as `SignupCredentials`, `LoginCredentials`, `UpdateProfileCredentials`, product id strings, and cart operation objects. Return values are often asserted with `as Product[]`, `as Cart`, etc.

Important distinction: TypeScript assertions do not validate JSON at runtime. If the API returns a malformed payload, the compiler cannot protect the app from it.

A future refinement could specify `createAsyncThunk<ReturnType, ArgumentType>` generics explicitly where inference is not strong enough, and define response envelope interfaces consistently.

## 6. Findings and opportunities

| File | Existing implementation | Issue | Recommendation | Priority | Reason |
|---|---|---|---|---|---|
| `src/features/mainSlice.ts` | Declares a separate `User` interface with numeric `id`, `city`, etc. | It is a different user model from `types/user.ts` and may be confusing. | Rename it `DemoUser` or remove the demo slice if unused. | Medium | Avoid ambiguous domain types. |
| `src/types/checkout.ts` | Declares `CheckoutFormData`. | No usage found. | Use it in checkout/profile form if needed, or remove it if obsolete. | Low | Prevent unused contracts. |
| `src/types/cart.ts` | Declares `CartResponse`. | Cart thunks do not use it. | Type the response envelope and use it consistently, or remove the unused type. | Low | Align declared contracts with actual API code. |
| `src/features/authSlice.ts` | Returns `data.userData`/`data.user` without explicit return type or runtime validation. | API response assumptions are not checked. | Add small response interfaces and keep parsing typed; runtime validation only if API trust boundary warrants it. | Medium | Better API contract clarity. |
| `src/features/productSlice.ts` | Uses `as ProductPreview[]`, `as Product`, `as Product[]`. | Assertions can hide server/client contract mismatch. | Type response envelopes and centralize response parsing. | Medium | Reduce unsafe assumptions. |
| `src/features/cartSlice.ts` | Uses `as Cart`. | Same runtime trust issue. | Type `{ cart: Cart; ... }` response shape. | Medium | Safer server-data handling. |
| `src/components/DashBoard.tsx` | `sortBy` and `priceRange` are inferred as `string`. | Any string can be assigned even though only a few values are valid. | Define literal union types for sort and price filter values. | Low | Prevent invalid filter state. |
| `src/components/checkout/ProfileUtils.tsx` | Uses `NonNullable<RootState["auth"]["user"]>` and `as const` required fields. | Good type-safe approach; avoid duplicating the user shape. | Retain this pattern. | — | Reuses the store's canonical user type. |
| `src/pages/Profile.tsx` | `handleSubmit` uses `React.SubmitEvent<HTMLFormElement>`. | Confirm compatibility with the installed React type version; common event typing is `React.FormEvent<HTMLFormElement>`. | Use the event type supported by the installed `@types/react` and validate with `npm run build`. | Medium | Avoid version-specific type errors. |

## 7. `any` and weak typing

No explicit `any` token was found in the inspected source files. The more meaningful weak spots are:
- generic `string` for constrained filter values;
- unvalidated API JSON asserted to domain types;
- broad `unknown` catches are correctly narrowed in several event handlers;
- `mainSlice` has its own user interface separate from the auth user model.

## 8. Viva explanation

> “I define shared domain contracts in `src/types` so that components and Redux slices agree on what a user, product and cart look like. The Redux root state and dispatch types are inferred from the configured store, so I do not manually maintain a separate root-state interface. For product lists I use `ProductPreview`, and the detail model extends it with full fields. The main remaining limitation is that API JSON is cast to these types rather than runtime-validated.”
