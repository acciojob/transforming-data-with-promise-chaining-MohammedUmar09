//your JS code here. If required.
let startBtn = document.getElementById("btn");
startBtn.addEventListener("click", startFunc);

let output = document.getElementById("output");

function startFunc(event){
	let num = document.getElementById("ip").value;

	let promise1 = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve(num);
		}, 2000);
	});

	let promise2 = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve();
		}, 2000);
	});

	let promise3 = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve();
		}, 1000);
	});

	let promise4 = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve();
		}, 1000);
	});

	let promise5 = new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve();
		}, 1000);
	});

	
	promise1.then((n) => {
		output.innerHTML = `Result: ${n}`;
		return promise1.then(() => n);
	}).then((n) => { 
		output.innerHTML = `Result: ${n * 2}`;
		return n*2;
	}).then((n) => {
		output.innerHTML = `Result: ${n - 3}`;
		return n-3;
	}).then((n) => {
		output.innerHTML = `Result: ${n/2}`;
		return n/2;
	}).then((n) => {
		output.innerHTML = `Final Result: ${n+10}`;
	});
}



