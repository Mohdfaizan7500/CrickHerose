import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  banner_pic: null,
  logo_pic: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    set_banner_pic: (state, action) => {
      state.banner_pic = action.payload;
    },
    clear_banner_pic: (state) => {
      state.banner_pic = null;
    },

    set_logo_pic: (state, action) => {
      state.logo_pic = action.payload;
    },
    clear_logo_pic: (state) => {
      state.logo_pic = null;
    },
  },
});

export const { 
  set_banner_pic, 
  clear_banner_pic, 
  set_logo_pic, 
  clear_logo_pic 
} = userSlice.actions;

export default userSlice.reducer;
