// JavaScript practice: basic → advanced utilities

// Basic functions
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

// Array utilities
function sumArray(arr) {
	return arr.reduce((s, v) => s + v, 0);
}

function maxArray(arr) {
	if (!arr.length) return undefined;
	return arr.reduce((m, v) => (v > m ? v : m), arr[0]);
}

function filterEven(arr) {
	return arr.filter(isEven);
}

function mapDouble(arr) {
	return arr.map((v) => v * 2);
}

// Intermediate utilities
function unique(arr) {
	return Array.from(new Set(arr));
}

function flatten(arr) {
	return arr.reduce((out, v) => out.concat(v), []);
}

function chunk(arr, size) {
	const out = [];
	for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
	return out;
}

function shuffle(arr) {
	const a = arr.slice();
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

// Advanced utilities
function debounce(fn, wait) {
	let timeout;
	return function (...args) {
		const ctx = this;
		clearTimeout(timeout);
		timeout = setTimeout(() => fn.apply(ctx, args), wait);
	};
}

function throttle(fn, wait) {
	let last = 0;
	return function (...args) {
		const now = Date.now();
		if (now - last >= wait) {
			last = now;
			fn.apply(this, args);
		}
	};
}

function curry(fn) {
	return function curried(...args) {
		if (args.length >= fn.length) return fn.apply(this, args);
		return function (...rest) {
			return curried.apply(this, args.concat(rest));
		};
	};
}

function compose(...fns) {
	return function (arg) {
		return fns.reduceRight((acc, fn) => fn(acc), arg);
	};
}

// Example usage runner
function main() {
	console.log(greet('World'));
	console.log('add(2,3)=', add(2, 3));
	console.log('multiply(4,5)=', multiply(4, 5));
	console.log('isEven(5)=', isEven(5));

	const arr = [1, 2, 3, 4, 5];
	console.log('sumArray=', sumArray(arr));
	console.log('maxArray=', maxArray(arr));
	console.log('filterEven=', filterEven(arr));
	console.log('mapDouble=', mapDouble(arr));

	const arr2 = [1, 2, 2, 3, 4, 4];
	console.log('unique=', unique(arr2));
	console.log('flatten=', flatten([[1, 2], [3, 4], [5]]));
	console.log('chunk=', chunk([1, 2, 3, 4, 5, 6], 2));
	console.log('shuffle sample=', shuffle([1, 2, 3, 4, 5]));

	// debounce example (will run once after 300ms)
	const deb = debounce(() => console.log('debounced called'), 300);
	deb();
	deb();

	// throttle example
	const thr = throttle(() => console.log('throttled called'), 200);
	thr();
	thr();

	// curry example
	function sum3(a, b, c) {
		return a + b + c;
	}
	const cur = curry(sum3);
	console.log('curry=', cur(1)(2)(3));

	// compose example
	const double = (x) => x * 2;
	const inc = (x) => x + 1;
	const f = compose(double, inc);
	console.log('compose(double,inc)(3)=', f(3));
}

if (typeof module !== 'undefined' && require && require.main === module) main();

module.exports = {
	greet,
	add,
	multiply,
	isEven,
	sumArray,
	maxArray,
	filterEven,
	mapDouble,
	unique,
	flatten,
	chunk,
	shuffle,
	debounce,
	throttle,
	curry,
	compose,
};

