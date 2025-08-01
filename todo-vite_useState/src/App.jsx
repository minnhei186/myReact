import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


const Display = function display(props) {
	return (
		<p>{props.countState}</p>
	);
};

const CountButton = function countButton(props) {

	function clickButton(){
		props.countFunc(prev => prev+1);
	}

	return (
		<button onClick={clickButton}>クリックしてね</button>
	);
};

const Timer = function timerFunc() {

	const [countState,setCount] = useState(0);
	return (
		<>
		<p>timer</p>
		<Display  countState={countState} />
		<CountButton countState={countState} countFunc={setCount} />
		</>
	);
}


export function App() {
  return (
    <>
     <Timer />
    </>
  )
}

