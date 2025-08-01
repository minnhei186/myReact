import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    value: '',
}


export const inputSlice = createSlice({
    name:'input',
    initialState:initialState,
    reducers:{
        inputValue(state,action){
            state.value=action.payload;
        },
    }
})

export const  inputValue  = inputSlice.actions.inputValue;
export default inputSlice.reducer;
