import { createSlice } from "@reduxjs/toolkit";
import { fetchData , Get_all_post,Admin_get, Get_user_post} from '../utils/thunkApis';

const initialState = {
  data: [],
  CMS_edit:[],
  user_post:[],
  admin_Data:[],
  loading: false,
  postData: false,
};

export const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {
    addInputData: (state, action) => {
      state.inputData = action.payload
    },
    imageUpload: (state, action) => {
      state.image = action.payload;
    },
    postDataFalse: (state, action) => {
      
      state.postData = action.payload==="false"  && false;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.CMS_edit = action.payload;
       state.loading = true;
    });

    // for getting data
    builder.addCase(Get_user_post.fulfilled, (state, action) => {
      state.user_post = action.payload;
      
    });

    builder.addCase(Get_all_post.fulfilled, (state, action) => {
      state.data = action.payload;
      state.loading = true;
    });
    builder.addCase(Admin_get.fulfilled, (state, action) => {
      state.admin_Data = action.payload;
      state.loading = true;
    });
  },
});
export const { addInputData,imageUpload,postDataFalse } = dataSlice.actions;
export default dataSlice.reducer;