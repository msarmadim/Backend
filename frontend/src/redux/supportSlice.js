import { createSlice } from "@reduxjs/toolkit";
import { get_help, get_support } from "../utils/thunkApis";
const initialState={
    support:[],
    help:[],
}

const supportSlice =createSlice({
  name:"support" ,
  initialState,
   extraReducers:(builder)=>{
    builder.addCase(get_support.fulfilled, (state,action)=>{
        state.support=action.payload

    })
    builder.addCase(get_help.fulfilled,(state,action)=>{
        state.help=action.payload
    })
   }
})

export default supportSlice.reducer
