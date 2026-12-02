//your JS code here. If required.
let startBtn = document.getElementById("btn");
startBtn.addEventListener("click", startFunc);

let output = document.getElementById("output");

function startFunc(event){
	let num = document.getElementById("ip").value;

	let promise1 = (num) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(num);
			}, 2000);
		});
	}

	let promise2 = (data) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data*2);
			}, 2000);
		});
	}

	let promise3 = (data) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data-3);
			}, 1000);
		});
	}

	let promise4 = (data) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data/2);
			}, 1000);
		});
	}

	let promise5 = (data) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data+10);
			}, 1000);
		});
	}

	
	promise1(data).then((data) => {
		output.innerHTML = `Result: ${data}`;
		return promise2(data);
	}).then((data) => { 
		output.innerHTML = `Result: ${data}`;
		return promise3(data);
	}).then((data) => {
		output.innerHTML = `Result: ${data}`;
		return promise4(data);
	}).then((data) => {
		output.innerHTML = `Result: ${data}`;
		return promise5(data);
	}).then((data) => {
		output.innerHTML = `Final Result: ${data}`;
	});
}



