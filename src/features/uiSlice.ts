import { createSlice } from "@reduxjs/toolkit";
interface UIState {
  isSidebarOpen: boolean;
  isDarkMode: boolean;
}

const initialState: UIState = {
  isSidebarOpen: true,
  isDarkMode: false,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },
  },
});

export const { toggleSidebar, toggleTheme } = uiSlice.actions;

export default uiSlice.reducer;
