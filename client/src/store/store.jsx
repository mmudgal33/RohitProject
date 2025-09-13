import { configureStore } from "@reduxjs/toolkit";
// import {counterSlice, privacySlice, authSlice} from './slice' 
import { authSlice} from './authSlice' 

export const rohitStore = configureStore({
    reducer: {
        // counter: counterSlice.reducer,
        // privacy: privacySlice.reducer,
        auth: authSlice.reducer
    }
})