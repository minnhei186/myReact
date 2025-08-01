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
        decrement(state) {
            state.count -= 1;
        },
        PlusReflection(state,action){
            state.count=Number(action.payload)+Number(state.count);
        },
    },
});

export const  increment  = todoSlice.actions.increment;
export const  decrement  = todoSlice.actions.decrement;
export const  PlusReflection = todoSlice.actions.PlusReflection;
export default todoSlice.reducer;
