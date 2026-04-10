import { configureStore } from "@reduxjs/toolkit";
import dataSlice from "./dataSlice";
import NotificationSlice from "./notificationSlice";
import userSlice from "./userSlice";
import supportSlice from "./supportSlice";
import categorySlice from "./categorySlice";
const store=configureStore({
    reducer:{
       cms:dataSlice,
       support:supportSlice,
       notification:NotificationSlice,
       user:userSlice,
       category:categorySlice
    }
})
 export {store}