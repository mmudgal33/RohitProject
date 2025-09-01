import { configureStore } from "@reduxjs/toolkit";
import {counterSlice, privacySlice, authSlice} from './slice' 

export const rohitStore = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        privacy: privacySlice.reducer,
        auth: authSlice.reducer
    }
})