import { configureStore } from "@reduxjs/toolkit";
import mainReducer from "../features/mainSlice";
import uiReducer from "../features/uiSlice";
import authReducer from "../features/authSlice";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    main: mainReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
