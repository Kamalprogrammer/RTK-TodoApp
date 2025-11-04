import { configureStore } from "@reduxjs/toolkit";
// yahan par reducer ki information provide krna 

import todoReducer from '../features/todo/todoSlice'
export const store = configureStore({
    reducer:todoReducer
})

