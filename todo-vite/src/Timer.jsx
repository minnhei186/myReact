import './App.css'
import { useSelector,useDispatch } from 'react-redux';
import { increment } from './todoSlice.js';
import { decrement } from './todoSlice.js';
import { Input } from './input.jsx';



const Display = function display() {
	const count = useSelector(state => state.todo.count);
	return (
		<>
		<p>{count}</p>
		</>
	);
};

const CountPlusButton = function countPlusButton() {
	const dispatch = useDispatch();

	function clickPlusButton (){
		dispatch(increment());
	}


	return (
		<button onClick={clickPlusButton}>+</button>
	);
};

const CountMinusButton = function countMinusButton() {
	const dispatch = useDispatch();

	function clickMinusButton (){
		dispatch(decrement());
	}
	return (
		<button onClick={clickMinusButton}>-</button>
	)


}

export const Timer = function timerFunc() {

	return (
		<>
		<p>timer</p>
		<Display />
		<CountPlusButton />
		<CountMinusButton />
		<div>
			<Input />
		</div>
		</>
	);
}

