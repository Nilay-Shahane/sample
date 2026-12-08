import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Product, ProductPreview } from "../types/product";

interface ProductState {
  products: ProductPreview[];
  searchResults: ProductPreview[];
  selectedProduct: Product | null;

  productsStatus: "idle" | "loading" | "succeeded" | "failed";
  detailsStatus: "idle" | "loading" | "succeeded" | "failed";
  searchStatus: "idle" | "loading" | "succeeded" | "failed";

  error: string | null;
}

const initialState: ProductState = {
  products: [],
  selectedProduct: null,
  searchResults: [],

  productsStatus: "idle",
  detailsStatus: "idle",
  searchStatus: "idle",

  error: null,
};

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch("http://localhost:5000/api/products");
    console.log(response);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch products");
    }

    return data.products as ProductPreview[];
  },
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id: string) => {
    const response = await fetch(`http://localhost:5000/api/products/${id}`);

    console.log(response);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Failed to fetch product");
    }

    return data.product as Product;
  },
);

export const searchProducts = createAsyncThunk(
  "products/searchProducts",
  async (search: string) => {
    console.log("Search thunk ");
    const response = await fetch(
      `http://localhost:5000/api/products/search?search=${encodeURIComponent(search)}`,
    );
    const data = await response.json();
    console.log("Searchresp", data);

    if (!response.ok) {
      throw new Error(data.message || "Failed to search products");
    }

    return data.products as Product[];
  },
);

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailsStatus = "idle";
      state.error = null;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.searchStatus = "idle";
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(fetchProducts.pending, (state) => {
        state.productsStatus = "loading";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productsStatus = "succeeded";
        state.products = action.payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.productsStatus = "failed";
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(fetchProductById.pending, (state) => {
        state.detailsStatus = "loading";
        state.error = null;
        state.selectedProduct = null;
      })

      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailsStatus = "succeeded";
        state.selectedProduct = action.payload;
        state.error = null;
      })

      .addCase(fetchProductById.rejected, (state, action) => {
        state.detailsStatus = "failed";
        state.error = action.error.message || "Something went wrong";
      })
      .addCase(searchProducts.pending, (state) => {
        state.searchStatus = "loading";
        state.error = null;
      })

      .addCase(searchProducts.fulfilled, (state, action) => {
        state.searchStatus = "succeeded";
        state.searchResults = action.payload;
        state.error = null;
      })

      .addCase(searchProducts.rejected, (state, action) => {
        state.searchStatus = "failed";
        state.error = action.error.message || "Search failed";
      });
  },
});
//#TODO do we need searchResults[]
export const { clearSelectedProduct, clearSearchResults } =
  productSlice.actions;

export default productSlice.reducer;
