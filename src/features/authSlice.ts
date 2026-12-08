import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type {
  User,
  LoginCredentials,
  SignupCredentials,
  UpdateProfileCredentials,
} from "../types/user";

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  status: "idle" | "loading" | "succeeded" | "failed";
  isCheckingAuth: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  status: "idle",
  isCheckingAuth: true,
  error: null,
};

export const checkAuth = createAsyncThunk("auth/checkAuth", async () => {
  const response = await fetch("http://localhost:5000/api/auth/getMe", {
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error("Unable to authenticate user");
  }
  console.log("checkAuth", data);
  return data.userData;
});

export const signupUser = createAsyncThunk(
  "auth/signupUser",
  async (credentials: SignupCredentials) => {
    const response = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(credentials),
    });

    const data = await response.json();
    console.log(data);
    console.log(response.ok);
    if (!response.ok) {
      console.log(data.message);
      throw new Error(data.message || "Signup failed");
    }

    return data.user;
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials: LoginCredentials) => {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Login failed");
    }
    console.log(response);
    return data.user;
  },
);

export const logoutUser = createAsyncThunk("auth/logoutUser", async () => {
  const response = await fetch("http://localhost:5000/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Logout failed");
  }

  return data;
});

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (credentials: UpdateProfileCredentials) => {
    const response = await fetch("http://localhost:5000/api/auth/me", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Profile update failed");
    }
    console.log(data);
    return data.user;
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.status = "idle";
      state.isCheckingAuth = false;
      state.error = null;
    },
    errorClose: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(signupUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(signupUser.rejected, (state, action) => {
        console.log(action);
        console.log("Action payload", action.payload);
        console.log("Action error", action.error);
        state.status = "failed";
        state.error = action.error.message || "Signup failed";
        console.log("state error", state.error);
      })

      .addCase(loginUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Login failed";
      })

      .addCase(checkAuth.pending, (state) => {
        state.isCheckingAuth = true;
        state.error = null;
        state.status = "loading";
      })
      .addCase(checkAuth.fulfilled, (state, action) => {
        state.isCheckingAuth = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.status = "succeeded";
        state.error = null;
      })
      .addCase(checkAuth.rejected, (state, action) => {
        state.isCheckingAuth = false;
        state.user = null;
        state.isAuthenticated = false;
        state.status = "failed";
        state.error = action.error.message || "Authorization failed";
      })
      .addCase(logoutUser.pending, (state) => {
        state.isCheckingAuth = true;
        state.error = null;
        state.status = "loading";
      })

      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.status = "idle";
        state.isCheckingAuth = false;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.error = action.error.message || "Logout failed";
        state.isCheckingAuth = false;
        state.status = "failed";
      })
      .addCase(updateProfile.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      .addCase(updateProfile.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload;
        console.log("update user", state.user);
        state.error = null;
      })

      .addCase(updateProfile.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message || "Profile update failed";
      });
  },
});

export const { logout, errorClose } = authSlice.actions;

export default authSlice.reducer;
