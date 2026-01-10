
// let sum = 0;
// for (let i = 1; i <= 10; i++) {
//     sum = i + sum;
// }
// console.log(sum);

function greet(line) {
    return `Hello, ${line}!`;
}
console.log(greet('Alice'));

function isEven(n) {
	return n % 2 === 0;
}
console.log(isEven(4));

const arr =[1,2,3,4,5];
let sum = 0;
for (let i = 0; i<arr.length; i++){
     sum +=arr[i];
}
console.log(sum);

const arre =[1,2,3,4,5];
let sum2 = 0;
for (let i = 0; i<arre.length; i++){
     sum2 +=arre[i];
}
console.log(sum2);


function greet(name) {
	return `Hello, ${name}!`;
}

function add(a, b) {
	return a + b;
}

function multiply(a, b) {
	return a * b;
}

function isEven(n) {
	return n % 2 === 0;
}