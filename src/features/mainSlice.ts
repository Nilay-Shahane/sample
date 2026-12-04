import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
interface User {
  id: number;
  name: string;
  email: string;
  city: string;
}
interface MainState {
  userData: User[];
  loading: boolean;
  error: string | null;
}

export const fetchUsers = createAsyncThunk("main/fetchUsers", async () => {
  const response = await fetch("http://localhost:3000/users");
  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return await response.json();
});

export const searchUsers = createAsyncThunk(
  "main/searchUsers",
  async (search: string) => {
    const searchResp = await fetch(
      `http://localhost:3000/users?name:contains=${encodeURIComponent(search)}`,
    );

    if (!searchResp.ok) {
      throw new Error("Search failed of users ");
    }

    return await searchResp.json();
  },
);

const initialState: MainState = { userData: [], loading: false, error: null };

const mainSlice = createSlice({
  name: "main",

  initialState: initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Something went wrong";
      })

      .addCase(searchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(searchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.userData = action.payload;
      })

      .addCase(searchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Something went wrong";
      });
  },
});

export default mainSlice.reducer;
