import {configureStore} from "@reduxjs/toolkit"
import {setupListeners} from "@reduxjs/toolkit/query"
import authSlice from "./authSlice";


const store=configureStore({
    reducer:{
        auth:authSlice
    }
})

export default store;
