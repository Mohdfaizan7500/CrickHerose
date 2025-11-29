import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  Theme: "light", // or 'dark'
};

const authReducer = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.Theme = action.payload; // set manually (light/dark)
    },
    toggleTheme: (state) => {
      state.Theme = state.Theme === "light" ? "dark" : "light";
    },
  },
});

export const { setTheme, toggleTheme } = authReducer.actions;
export default authReducer.reducer;
