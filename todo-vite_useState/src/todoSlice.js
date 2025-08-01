import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    count: 0,
}


export const todoSlice = createSlice({
    name: 'todo',
    initialState: initialState,
    reducers: {
        increment(state) {
            state.count += 1;
        },
    },
});