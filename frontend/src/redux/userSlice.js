import { createSlice } from "@reduxjs/toolkit";
import { get_all_users,Get_user_of_month } from "../utils/thunkApis";

const initialState = {
  all_users: [],
  user_of_month:[],
  totalUser:0
};

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {}, 
  extraReducers: (builder) => {
    builder.addCase(get_all_users.fulfilled, (state, action) => {
      state.all_users = action.payload;
    });

    builder.addCase(Get_user_of_month.fulfilled, (state, action) => {
      state.user_of_month = action.payload.result;
      state.totalUser = action.payload.totalUserCount;
    }); 
  },
});

export default userSlice.reducer;
