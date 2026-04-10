import { createSlice } from "@reduxjs/toolkit";
import { get_categories } from "../utils/thunkApis";

const initialState = {
  category_list: []
};

const categorySlice = createSlice({
  name: "categories",
  initialState,
  reducers: {}, 
  extraReducers: (builder) => {
    builder.addCase(get_categories.fulfilled, (state, action) => {
      state.category_list = action.payload;
    });
  },
});

export default categorySlice.reducer;
