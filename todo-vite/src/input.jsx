import { useSelector, useDispatch } from 'react-redux';
import { inputValue } from './inputSlice.js';;
import { PlusReflection } from './todoSlice.js';

function inputButtonThunk() {
    return function thunk(dispatch,getState) {
        const value = getState().input.value;
        dispatch(PlusReflection(value));
    }
}

 const InputButton = function inputButton(){
    const dispatch = useDispatch();

    function handleClick(){
        dispatch(inputButtonThunk());
    }

    return (
        <button onClick={handleClick}>+</button>
    )
 }

 export  const Input = function input(){
    const value = useSelector(state=>state.input.value);
    const dispatch = useDispatch();

    function inputfunk(e){
            dispatch(inputValue(e.target.value))
    };
     return (
        <>
         <input type="text" value={value} onChange={inputfunk} />
         <InputButton />
         </>
     );
 };

