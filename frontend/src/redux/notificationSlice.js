import { createSlice } from "@reduxjs/toolkit";
import { get_report_notification } from "../utils/thunkApis";

const initialState = {
  report_notification: [],
};

const NotificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {}, // You can define reducers here if needed
  extraReducers: (builder) => {
    builder.addCase(get_report_notification.fulfilled, (state, action) => {
      state.report_notification = action.payload;
    });
  },
});

export default NotificationSlice.reducer;
