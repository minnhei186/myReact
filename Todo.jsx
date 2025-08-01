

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

export const Timer = function timerFunc() {

	const [countState,setCount] = React.useState(0);
	return (
		<>
		<p>timer</p>
		//React.createElement('p',null,'timer')
		<Display  countState={countState} />
		//React.createElement('p',null,'')
		<CountButton countState={countState} countFunc={setCount} />
		</>
	);
}
