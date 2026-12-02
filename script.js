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

	let promise2 = (data2) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data2);
			}, 2000);
		});
	}

	let promise3 = (data3) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data3);
			}, 1000);
		});
	}

	let promise4 = (data4) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data4);
			}, 1000);
		});
	}

	let promise5 = (data5) => {
		return new Promise((resolve, reject) => {
			setTimeout(() => {
				resolve(data5);
			}, 1000);
		});
	}

	
	promise1(num).then((data) => {
		output.innerHTML = `Result: ${data}`;
		return promise2(data);
	}).then((data2) => { 
		let data3 = data2 * 2;
		output.innerHTML = `Result: ${data3}`;
		return promise3(data3);
	}).then((data3) => {
		let data4 = data3 - 3;
		output.innerHTML = `Result: ${data4}`;
		return promise4(data4);
	}).then((data4) => {
		let data5 = data4/2;
		output.innerHTML = `Result: ${data5}`;
		return promise5(data5);
	}).then((data5) => {
		let data6 = data5+10;
		output.innerHTML = `Final Result: ${data6}`;
	});
}



