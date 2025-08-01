import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './todoSlice.js'
import inputReducer from './inputSlice.js';

export const store = configureStore({
    reducer:{
        todo:todoReducer,
        input:inputReducer,
    },
});