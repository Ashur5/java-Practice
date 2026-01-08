/*
================================================================================
arrayObject.js
Comprehensive JavaScript guide: Arrays & Objects — Beginner → Advanced + DSA
================================================================================

Table of Contents (use editor search to jump):
1. Intro & Basics
2. Arrays - Creation, Access, Update, Delete
3. Common Array Operations
4. Functional Array Methods
5. Advanced Array Concepts
6. Objects - Basics & Patterns
7. Advanced Object Topics
8. Best Practices & Common Mistakes
9. DSA Problems (array & object focused)
10. Test harness & examples
11. References

Notes:
- This file is intended as a learning resource and collection of patterns and
  common DSA problems with solutions in JavaScript.
- Each section contains explanation comments and runnable examples.

================================================================================
*/

// ---------------------------- 1) INTRO & BASICS -------------------------------
// What are arrays and objects?
// - Array: ordered list of values (can have duplicates), zero-based indexed.
// - Object: key-value map (unordered keys), keys are strings or symbols.

// Basic creation examples:
const arrLiteral = [1, 2, 3]; // array literal
const arrConstruct = new Array(4); // creates array of length 4 (holes)

const objLiteral = { a: 1, b: 2 };
const objConstruct = new Object(); objConstruct.c = 3;

// Accessing and modifying:
// Arrays
arrLiteral[0]; // 1
arrLiteral[3] = 4; // append by index (sparse if > length)

// Objects
objLiteral.a; // 1
objLiteral['b']; // 2
objLiteral.d = 4; // add property

'typeof' in JS:
// typeof arrLiteral === 'object' (arrays are objects with special methods)
// Array.isArray(arrLiteral) === true

// ---------------------------- 2) ARRAYS: CRUD -------------------------------
// Create
const a1 = [];
const a2 = ["x", "y", "z"];
const a3 = Array.from({ length: 5 }, (_, i) => i); // [0,1,2,3,4]

// Read
const first = a2[0];
const last = a2[a2.length - 1];

// Update
a2[1] = 'Y'; // mutation
const a2new = a2.map(x => x.toUpperCase()); // immutable pattern

// Delete
a2.pop(); // removes last
const shifted = a2.shift(); // removes first
// splice for arbitrary delete/insert
const copy = a2.slice(0, 2); // non-destructive

// ----------------------- 3) COMMON ARRAY OPERATIONS -------------------------
// push, pop, shift, unshift
const ops = [];
ops.push(1); // [1]
ops.push(2,3); // [1,2,3]
ops.pop(); // returns 3 -> [1,2]
ops.unshift(0); // [0,1,2]
ops.shift(); // returns 0 -> [1,2]

// slice vs splice
const original = [0,1,2,3,4];
const part = original.slice(1,4); // [1,2,3]
// splice modifies original
const clone = [...original];
clone.splice(2, 2, 99); // removes two items at index 2, inserts 99

// indexOf/includes
original.indexOf(3); // 3
original.includes(2); // true

// iteration
for (let i = 0; i < original.length; i++) {
  // classic for-loop
}
for (const v of original) {
  // for...of
}
original.forEach((v, i) => {
  // side-effectful iteration
});

// ----------------------- 4) FUNCTIONAL ARRAY METHODS ------------------------
// map, filter, reduce
const nums = [1,2,3,4,5];
const doubled = nums.map(n => n * 2); // [2,4,6,8,10]
const evens = nums.filter(n => n % 2 === 0); // [2,4]
const sum = nums.reduce((acc, n) => acc + n, 0); // 15

// find / findIndex
const firstEven = nums.find(n => n % 2 === 0); // 2
const idx = nums.findIndex(n => n === 4); // 3

// every / some
const allPos = nums.every(n => n > 0); // true
const anyEven = nums.some(n => n % 2 === 0); // true

// flat / flatMap (ES2019+)
const nested = [1, [2, [3, 4]], 5];
const flattenedOne = [1, [2, 3], 4].flat(); // depth=1
const flatMapped = [1,2,3].flatMap(n => [n, n*2]); // [1,2,2,4,3,6]

// sort
const letters = ['b','a','z'];
letters.sort(); // ['a','b','z'] (mutates)
const numsToSort = [10,1,3,2];
numsToSort.sort( (x,y) => x-y ); // numeric sort

// chaining
const res = nums
  .filter(n => n % 2)
  .map(n => n * 10)
  .reduce((a,b) => a + b, 0);

// ----------------------- 5) ADVANCED ARRAY CONCEPTS -------------------------
// Sparse arrays and holes
const sparse = [];
sparse[10] = 'ten';
// sparse.length === 11; indices 0..9 are holes (no values assigned)
for (const ix in sparse) console.log(ix); // iterates existing keys only

// Typed arrays (ArrayBuffer, Uint8Array, Float64Array)
const buffer = new ArrayBuffer(16); // 16 bytes
const view = new Uint8Array(buffer);
view[0] = 255;

// Iterators & custom iterable
const iterable = {
  *[Symbol.iterator]() {
    yield 1;
    yield 2;
    yield 3;
  }
};
for (const v of iterable) { /* ... */ }

// Performance notes (O-notation guidance)
// - push/pop at end: O(1)
// - shift/unshift at start: O(n) (because elements reindex)
// - indexOf: O(n)
// - sort: O(n log n)

// ----------------------- 6) OBJECTS: BASICS & PATTERNS ----------------------
// Creation
const o1 = { name: 'Alice', age: 30 };
const o2 = Object.create(null); // truly empty map (no prototype)

// Access patterns
o1.name; o1['age'];

// Dynamic keys
const key = 'score';
o1[key] = 100; // set computed

// Object utilities
Object.keys(o1); // ['name','age','score']
Object.values(o1); // [ 'Alice', 30, 100 ]
Object.entries(o1); // [ ['name','Alice'], ['age',30], ... ]

// Shallow copy
const copyObj = { ...o1 };
const assignObj = Object.assign({}, o1);

// Deep copy caveat: JSON methods only work for serializable data and lose functions, undefined, symbols
const deepCopy = JSON.parse(JSON.stringify(o1));

// ----------------------- 7) ADVANCED OBJECT TOPICS -------------------------
// Property descriptors
const odesc = {};
Object.defineProperty(odesc, 'x', {
  value: 42,
  writable: false,
  enumerable: false,
  configurable: false
});

// Getters & setters
const user = {
  first: 'Sam',
  last: 'Smith',
  get full() { return `${this.first} ${this.last}`; },
  set full(name) { [this.first, this.last] = name.split(' '); }
};

// Prototype chain and inheritance
function Person(name) { this.name = name; }
Person.prototype.greet = function(){ return `Hi ${this.name}`; };
const p = new Person('Z');

// class syntax (syntactic sugar)
class Animal {
  constructor(name) { this.name = name; }
  speak() { return `${this.name} makes a sound`; }
}

// Proxies
const target = {};
const proxy = new Proxy(target, {
  get(t, prop, receiver) {
    if (!(prop in t)) return `missing:${String(prop)}`;
    return Reflect.get(t, prop, receiver);
  }
});

// Symbols
const id = Symbol('id');
const sObj = { [id]: 123, visible: true };

// Freeze / seal
const frozen = Object.freeze({ a:1 }); // cannot modify

// ------------------- 8) BEST PRACTICES & COMMON MISTAKES --------------------
// - Prefer immutable patterns (spread, map/filter) for predictable behavior
// - Beware of mutating shared objects/arrays
// - Avoid deep cloning via JSON for complex objects
// - Use Map/Set/WeakMap/WeakSet when keys are non-string or when you want better performance semantics

// Map example (preserves insertion order, keys are arbitrary values)
const m = new Map();
m.set({k:1}, 'objKey');

// Set example
const s = new Set([1,2,3,2]); // {1,2,3}

// ----------------- 9) DSA PROBLEMS (array & object focused) ---------------
// For each problem: short statement, solution, complexity notes.

// Problem 1: Two Sum (easy)
// Given array nums and target, return indices of two numbers adding up to target.
function twoSum(nums, target) {
  const map = new Map(); // value -> index
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return null;
}
// Time: O(n), Space: O(n)

// Problem 2: Best Time to Buy and Sell Stock (easy)
function maxProfit(prices) {
  let minPrice = Infinity;
  let maxProfit = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    maxProfit = Math.max(maxProfit, p - minPrice);
  }
  return maxProfit;
}
// Time: O(n)

// Problem 3: Contains Duplicate II (using map to track indices)
function containsNearbyDuplicate(nums, k) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (map.has(nums[i]) && i - map.get(nums[i]) <= k) return true;
    map.set(nums[i], i);
  }
  return false;
}

// Problem 4: Group Anagrams (medium) — use sorted string or char count as key
function groupAnagrams(strs) {
  const map = new Map();
  for (const s of strs) {
    const key = s.split('').sort().join('');
    const group = map.get(key) || [];
    group.push(s);
    map.set(key, group);
  }
  return Array.from(map.values());
}
// Time depends on sorting each string: O(N * k log k)

// Problem 5: Top K Frequent Elements (heap-like via bucket) (medium)
function topKFrequent(nums, k) {
  const freq = Object.create(null);
  for (const n of nums) freq[n] = (freq[n] || 0) + 1;
  const buckets = [];
  for (const num in freq) {
    const f = freq[num];
    buckets[f] = (buckets[f] || []).concat(Number(num));
  }
  const res = [];
  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {
    if (buckets[i]) res.push(...buckets[i]);
  }
  return res.slice(0, k);
}

// Problem 6: Sliding Window - Longest Substring Without Repeating Characters (medium)
function lengthOfLongestSubstring(s) {
  const map = new Map();
  let left = 0, maxLen = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (map.has(ch) && map.get(ch) >= left) left = map.get(ch) + 1;
    map.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}
// Time: O(n)

// Problem 7: Merge Intervals (medium)
function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  intervals.sort((a,b) => a[0] - b[0]);
  const res = [intervals[0].slice()];
  for (const [s,e] of intervals.slice(1)) {
    const last = res[res.length -1];
    if (s <= last[1]) last[1] = Math.max(last[1], e);
    else res.push([s,e]);
  }
  return res;
}

// Problem 8: Product of Array Except Self (without division) (medium)
function productExceptSelf(nums) {
  const n = nums.length;
  const out = Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) { out[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = n-1; i >=0; i--) { out[i] *= right; right *= nums[i]; }
  return out;
}
// Time: O(n), Space: O(1) extra (output doesn't count)

// Problem 9: Kth Largest Element (quickselect) (medium/hard depending on approach)
function kthLargest(nums, k) {
  // Quickselect helper
  function partition(left, right, pivotIndex) {
    const pivot = nums[pivotIndex];
    [nums[pivotIndex], nums[right]] = [nums[right], nums[pivotIndex]];
    let store = left;
    for (let i = left; i < right; i++) {
      if (nums[i] > pivot) { [nums[store], nums[i]] = [nums[i], nums[store]]; store++; }
    }
    [nums[right], nums[store]] = [nums[store], nums[right]];
    return store;
  }
  function select(left, right, kSmall) {
    if (left === right) return nums[left];
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivotNewIndex = partition(left, right, pivotIndex);
    if (kSmall === pivotNewIndex) return nums[kSmall];
    else if (kSmall < pivotNewIndex) return select(left, pivotNewIndex-1, kSmall);
    else return select(pivotNewIndex+1, right, kSmall);
  }
  return select(0, nums.length-1, k-1);
}

// Problem 10: Deep clone (objects & arrays) - recursive with cycle detection
function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (map.has(obj)) return map.get(obj);
  if (Array.isArray(obj)) {
    const arr = [];
    map.set(obj, arr);
    for (const v of obj) arr.push(deepClone(v, map));
    return arr;
  }
  // Date, RegExp and other built-ins
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);
  const copy = Object.create(Object.getPrototypeOf(obj));
  map.set(obj, copy);
  for (const [k, v] of Object.entries(obj)) copy[k] = deepClone(v, map);
  return copy;
}

// More problem templates (you can add more):
// - Rotate array (reverse method)
// - Find median from two sorted arrays
// - Subarray sum equals K (hash map prefix sums)
// - 2D matrix rotation, spiral traversal

// ------------------- 10) TEST HARNESS & EXAMPLES ---------------------------
function _runTests() {
  console.log('\n--- Basic tests ---');
  console.log('twoSum:', twoSum([2,7,11,15], 9));
  console.log('maxProfit:', maxProfit([7,1,5,3,6,4]));
  console.log('groupAnagrams:', groupAnagrams(['eat','tea','tan','ate','nat','bat']));
  console.log('lengthOfLongestSubstring:', lengthOfLongestSubstring('abcabcbb'));
  console.log('productExceptSelf:', productExceptSelf([1,2,3,4]));
  const objA = {a:1, b:{c:2}};
  const cloneA = deepClone(objA);
  cloneA.b.c = 5;
  console.log('deepClone works:', objA.b.c === 2 && cloneA.b.c === 5);
}

if (require && require.main === module) _runTests();

// ---------------------- 11) REFERENCES ------------------------------------
// MDN: Arrays, Objects, Map/Set, Typed Arrays
// Eloquent JS: chapters on arrays
// LeetCode: DSA problem descriptions

/*
================================================================================
End of file. Add more problems and examples as you like; this is intentionally
extensive but not literally "everything on the internet." If you'd like, I can
continue to add more problems, explanations, or expand any section to include
diagrams, complexity derivations, or interactive tests.
================================================================================
*/