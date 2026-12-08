import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Cart, QuantityAction } from "../types/cart";

interface CartState {
  cart: Cart | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

const initialState: CartState = {
  cart: null,
  status: "idle",
  error: null,
};

export const fetchCart = createAsyncThunk("cart/fetchCart", async () => {
  const response = await fetch("http://localhost:5000/api/cart", {
    method: "GET",
    credentials: "include",
  });

  const data = await response.json();
  console.log("Cart get", data);

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch cart");
  }

  return data.cart as Cart;
});

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (productId: string) => {
    const response = await fetch("http://localhost:5000/api/cart/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId }),
    });

    const data = await response.json();
    console.log("Cart add", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to add product to cart");
    }

    return data.cart as Cart;
  },
);

export const updateCartQuantity = createAsyncThunk(
  "cart/updateCartQuantity",
  async ({
    productId,
    action,
  }: {
    productId: string;
    action: QuantityAction;
  }) => {
    const response = await fetch("http://localhost:5000/api/cart/update", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId, action }),
    });

    const data = await response.json();
    console.log("Cart update", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to update cart quantity");
    }

    return data.cart as Cart;
  },
);

export const removeFromCart = createAsyncThunk(
  "cart/removeFromCart",
  async (productId: string) => {
    const response = await fetch("http://localhost:5000/api/cart/remove", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({ productId }),
    });

    const data = await response.json();
    console.log("Cart remove", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to remove product");
    }

    return data.cart as Cart;
  },
);

export const clearCart = createAsyncThunk("cart/clearCart", async () => {
  const response = await fetch("http://localhost:5000/api/cart", {
    method: "DELETE",
    credentials: "include",
  });

  const data = await response.json();
  console.log("Cart clear", data);
  if (!response.ok) {
    throw new Error(data.message || "Failed to clear cart");
  }

  return data.cart as Cart;
});

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(fetchCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })

      .addCase(fetchCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to fetch cart";
      })
      .addCase(addToCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(addToCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })

      .addCase(addToCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to add product";
      })
      .addCase(updateCartQuantity.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(updateCartQuantity.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })

      .addCase(updateCartQuantity.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to update cart quantity";
      })
      .addCase(removeFromCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })

      .addCase(removeFromCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to remove product";
      })

      .addCase(clearCart.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(clearCart.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cart = action.payload;
      })

      .addCase(clearCart.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Failed to clear cart";
      });
  },
});

export default cartSlice.reducer;
