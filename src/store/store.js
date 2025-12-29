import { configureStore } from "@reduxjs/toolkit";
import CounterReducer from './Counter'

export const store = configureStore({
    reducer:{
        counter:CounterReducer
    }
})