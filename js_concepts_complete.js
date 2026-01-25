// ============================================
// COMPLETE JAVASCRIPT CONCEPTS GUIDE
// ============================================

// ============================================
// 1. CLOSURES
// ============================================
console.log("\n--- CLOSURES WITH PRACTICAL EXAMPLES ---");

// A closure is a function that has access to variables from its outer scope
function outer() {
  const name = "John"; // outer scope variable
  
  function inner() {
    console.log(name); // inner function has access to outer scope
  }
  
  return inner;
}

const closure = outer();
closure(); // Output: John

// PRACTICAL EXAMPLE 1 - Counter with closure
function createCounter() {
  let count = 0;
  
  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1

// PRACTICAL EXAMPLE 2 - Bank Account with closure (private data)
function createBankAccount(initialBalance) {
  let balance = initialBalance;
  const transactions = [];
  
  return {
    deposit(amount) {
      balance += amount;
      transactions.push({ type: "deposit", amount, balance });
      console.log(`Deposited: $${amount}, New Balance: $${balance}`);
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Insufficient funds!");
        return balance;
      }
      balance -= amount;
      transactions.push({ type: "withdraw", amount, balance });
      console.log(`Withdrawn: $${amount}, New Balance: $${balance}`);
      return balance;
    },
    getBalance() {
      return balance;
    },
    getTransactionHistory() {
      return transactions;
    }
  };
}

const myAccount = createBankAccount(1000);
myAccount.deposit(500);      // Deposited: $500, New Balance: $1500
myAccount.withdraw(200);     // Withdrawn: $200, New Balance: $1300

// PRACTICAL EXAMPLE 3 - User Authentication Module
function createAuthModule() {
  let isLoggedIn = false;
  let currentUser = null;
  const users = { john: "password123", jane: "password456" };
  
  return {
    login(username, password) {
      if (users[username] === password) {
        isLoggedIn = true;
        currentUser = username;
        console.log(`${username} logged in successfully`);
        return true;
      }
      console.log("Invalid credentials");
      return false;
    },
    logout() {
      isLoggedIn = false;
      currentUser = null;
      console.log("Logged out successfully");
    },
    isAuthenticated() {
      return isLoggedIn;
    },
    getCurrentUser() {
      return currentUser;
    }
  };
}

const auth = createAuthModule();
auth.login("john", "password123");
console.log("Is authenticated:", auth.isAuthenticated()); // true
console.log("Current user:", auth.getCurrentUser());      // john
auth.logout();


// ============================================
// 2. PROMISES
// ============================================
console.log("\n--- PROMISES WITH PRACTICAL EXAMPLES ---");

// A Promise is an object that represents the eventual completion or failure of an asynchronous operation
const promise = new Promise((resolve, reject) => {
  const isSuccess = true;
  
  if (isSuccess) {
    resolve("Operation successful!");
  } else {
    reject("Operation failed!");
  }
});

promise
  .then((result) => console.log("Success:", result))
  .catch((error) => console.log("Error:", error))
  .finally(() => console.log("Promise settled"));

// Helper function for examples
function delayedPromise(ms, value) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(value);
    }, ms);
  });
}

// PRACTICAL EXAMPLE 1 - Simulated API call
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: "John Doe", email: "john@example.com" });
      } else {
        reject("Invalid user ID");
      }
    }, 1000);
  });
}

fetchUserData(1)
  .then((user) => console.log("User data:", user))
  .catch((error) => console.log("Error:", error));

// PRACTICAL EXAMPLE 2 - Promise.all for multiple API calls
function fetchUserPosts(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, title: "Post 1", content: "Content 1" },
        { id: 2, title: "Post 2", content: "Content 2" }
      ]);
    }, 500);
  });
}

function fetchUserComments(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, text: "Great post!" },
        { id: 2, text: "Thanks for sharing!" }
      ]);
    }, 700);
  });
}

// Fetch multiple resources in parallel
Promise.all([fetchUserPosts(1), fetchUserComments(1)])
  .then(([posts, comments]) => {
    console.log("Posts:", posts);
    console.log("Comments:", comments);
  });

// PRACTICAL EXAMPLE 3 - Promise.race for timeout handling
function fetchWithTimeout(url, timeout = 5000) {
  const fetchPromise = new Promise((resolve) => {
    setTimeout(() => resolve("Data fetched successfully"), 1000);
  });
  
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject("Request timeout"), timeout);
  });
  
  return Promise.race([fetchPromise, timeoutPromise]);
}

fetchWithTimeout("https://api.example.com", 3000)
  .then((data) => console.log(data))
  .catch((error) => console.log(error));

// PRACTICAL EXAMPLE 4 - Promise chaining for sequential operations
function processOrder(orderId) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ id: orderId, status: "Created" }), 500);
  });
}

function validatePayment(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...order, status: "Payment Verified" });
    }, 500);
  });
}

function shipOrder(order) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ...order, status: "Shipped" });
    }, 500);
  });
}

processOrder(123)
  .then((order) => validatePayment(order))
  .then((order) => shipOrder(order))
  .then((order) => console.log("Final order status:", order));


// ============================================
// 3. ASYNC/AWAIT
// ============================================
console.log("\n--- ASYNC/AWAIT WITH PRACTICAL EXAMPLES ---");

// async function always returns a Promise
async function fetchData() {
  try {
    // await pauses execution until the Promise settles
    const response = await delayedPromise(1000, "Fetched data");
    console.log("Async result:", response);
    return response;
  } catch (error) {
    console.log("Async error:", error);
  }
}

fetchData();

// PRACTICAL EXAMPLE 1 - Fetch user and posts together
async function loadUserProfile(userId) {
  try {
    console.log("Loading user profile...");
    const user = await fetchUserData(userId);
    console.log("User:", user);
    
    const posts = await fetchUserPosts(userId);
    console.log("User posts:", posts);
    
    return { user, posts };
  } catch (error) {
    console.log("Error loading profile:", error);
  }
}

// loadUserProfile(1);

// PRACTICAL EXAMPLE 2 - Parallel requests with Promise.all
async function loadUserDataInParallel(userId) {
  try {
    console.log("Loading user data in parallel...");
    const [user, posts, comments] = await Promise.all([
      fetchUserData(userId),
      fetchUserPosts(userId),
      fetchUserComments(userId)
    ]);
    
    console.log("Parallel data loaded:", { user, posts, comments });
    return { user, posts, comments };
  } catch (error) {
    console.log("Error:", error);
  }
}

// loadUserDataInParallel(1);

// PRACTICAL EXAMPLE 3 - Retry logic with async/await
async function fetchWithRetry(fetcher, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`Attempt ${i + 1}...`);
      const result = await fetcher();
      console.log("Success!");
      return result;
    } catch (error) {
      console.log(`Attempt ${i + 1} failed:`, error);
      if (i === maxRetries - 1) {
        throw error;
      }
      await delayedPromise(1000, null);
    }
  }
}

// PRACTICAL EXAMPLE 4 - Reading files/data sequentially
async function processMultipleUsers(userIds) {
  const results = [];
  
  for (const userId of userIds) {
    try {
      const user = await fetchUserData(userId);
      results.push(user);
    } catch (error) {
      console.log("Error fetching user:", error);
    }
  }
  
  return results;
}

// processMultipleUsers([1, 2, 3]);


// ============================================
// 4. CURRYING
// ============================================
console.log("\n--- CURRYING WITH PRACTICAL EXAMPLES ---");

// Currying is a technique of transforming a function that takes multiple arguments
// into a sequence of functions, each taking a single argument

// Regular function
function add(a, b, c) {
  return a + b + c;
}

console.log(add(1, 2, 3)); // 6

// Curried version
function curriedAdd(a) {
  return function(b) {
    return function(c) {
      return a + b + c;
    };
  };
}

console.log(curriedAdd(1)(2)(3)); // 6

// Arrow function currying
const curriedMultiply = (x) => (y) => (z) => x * y * z;
console.log(curriedMultiply(2)(3)(4)); // 24

// Practical example: Create configuration functions
const createMultiplier = (multiplier) => (number) => number * multiplier;
const double = createMultiplier(2);
const triple = createMultiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15

// Function to convert any function to curried version
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried(...args, ...nextArgs);
  };
}

const curriedRegularAdd = curry((a, b, c) => a + b + c);
console.log(curriedRegularAdd(1)(2)(3)); // 6
console.log(curriedRegularAdd(1, 2)(3)); // 6

// PRACTICAL EXAMPLE 1 - API request builder
const apiCall = (method) => (endpoint) => (data) => {
  return `${method} request to ${endpoint} with data: ${JSON.stringify(data)}`;
};

const postAPI = apiCall("POST");
const postToUsers = postAPI("/api/users");
console.log(postToUsers({ name: "John" }));

// PRACTICAL EXAMPLE 2 - Logger with different levels
const logger = (level) => (message) => (timestamp = new Date()) => {
  console.log(`[${level}] ${timestamp}: ${message}`);
};

const errorLogger = logger("ERROR");
const infoLogger = logger("INFO");

errorLogger("Something went wrong")();
infoLogger("User logged in")();

// PRACTICAL EXAMPLE 3 - Discount calculator
const applyDiscount = (discountPercent) => (originalPrice) => {
  return originalPrice * (1 - discountPercent / 100);
};

const apply10PercentDiscount = applyDiscount(10);
const apply20PercentDiscount = applyDiscount(20);

console.log("Price after 10% discount:", apply10PercentDiscount(100));
console.log("Price after 20% discount:", apply20PercentDiscount(100));

// PRACTICAL EXAMPLE 4 - Event handler factory
const createEventHandler = (eventType) => (callback) => (element) => {
  element.addEventListener(eventType, callback);
  return `Event listener attached for ${eventType}`;
};

const onClickHandler = createEventHandler("click");
const onHoverHandler = createEventHandler("hover");


// ============================================
// 5. COMPOSITION
// ============================================
console.log("\n--- COMPOSITION WITH PRACTICAL EXAMPLES ---");

// Function composition is combining multiple functions to create a new function
// The output of one function becomes the input of the next

// Individual functions
const addTwo = (x) => x + 2;
const multiplyByThree = (x) => x * 3;
const square = (x) => x * x;

// Compose function (right to left)
function compose(...fns) {
  return (x) => fns.reduceRight((acc, fn) => fn(acc), x);
}

const composedFn = compose(square, multiplyByThree, addTwo);
console.log(composedFn(5)); // ((5 + 2) * 3) ^ 2 = (7 * 3) ^ 2 = 21 ^ 2 = 441

// Pipe function (left to right)
function pipe(...fns) {
  return (x) => fns.reduce((acc, fn) => fn(acc), x);
}

const pipedFn = pipe(addTwo, multiplyByThree, square);
console.log(pipedFn(5)); // ((5 + 2) * 3) ^ 2 = 441

// PRACTICAL EXAMPLE 1 - Data transformation pipeline
const users = [
  { name: "Alice", age: 25, active: true },
  { name: "Bob", age: 30, active: false },
  { name: "Charlie", age: 35, active: true }
];

const getNames = (users) => users.map((u) => u.name);
const toUpperCase = (names) => names.map((n) => n.toUpperCase());
const joinWithComma = (names) => names.join(", ");

const getUserNames = pipe(getNames, toUpperCase, joinWithComma);
console.log(getUserNames(users)); // "ALICE, BOB, CHARLIE"

// PRACTICAL EXAMPLE 2 - Text processing pipeline
const trim = (str) => str.trim();
const toLowerCase = (str) => str.toLowerCase();
const removeExtraSpaces = (str) => str.replace(/\s+/g, " ");
const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

const processText = pipe(trim, toLowerCase, removeExtraSpaces, capitalize);
console.log(processText("  HELLO    WORLD  ")); // "Hello world"

// PRACTICAL EXAMPLE 3 - Mathematical operations
const divide = (x) => (y) => x / y;
const multiply = (x) => (y) => x * y;
const add2 = (x) => (y) => x + y;

const calculate = pipe(
  (x) => add2(x)(10),    // x + 10
  (x) => multiply(x)(2), // (x + 10) * 2
  (x) => divide(x)(3)    // ((x + 10) * 2) / 3
);

console.log(calculate(5)); // ((5 + 10) * 2) / 3 = 10

// PRACTICAL EXAMPLE 4 - Data filtering and sorting
const filterActive = (users) => users.filter((u) => u.active);
const sortByAge = (users) => users.sort((a, b) => a.age - b.age);
const extractNames = (users) => users.map((u) => u.name);

const getActiveUserNamesSorted = pipe(filterActive, sortByAge, extractNames);
console.log(getActiveUserNamesSorted(users)); // ["Alice", "Charlie"]


// ============================================
// 6. SETTIMEOUT & TIMING
// ============================================
console.log("\n--- SETTIMEOUT & TIMING WITH PRACTICAL EXAMPLES ---");

// setTimeout executes code after a specified delay (in milliseconds)
setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000);

// Clearing timeout
const timeoutId = setTimeout(() => {
  console.log("This will not run");
}, 1000);

// Uncomment to cancel the timeout
// clearTimeout(timeoutId);

// PRACTICAL EXAMPLE 1 - Form submission delay
function submitForm(data) {
  console.log("Form submitted:", data);
}

function delayedFormSubmit(data, delayMs = 2000) {
  console.log("Processing form...");
  setTimeout(() => {
    submitForm(data);
  }, delayMs);
}

// delayedFormSubmit({ name: "John", email: "john@example.com" }, 1000);

// PRACTICAL EXAMPLE 2 - Debounced search
let searchTimeout;
function handleSearch(query) {
  clearTimeout(searchTimeout);
  console.log("Searching for:", query);
  
  searchTimeout = setTimeout(() => {
    console.log("API call with query:", query);
  }, 500);
}

// PRACTICAL EXAMPLE 3 - Loading indicator with timeout
function showLoadingWithTimeout(duration = 3000) {
  console.log("Loading started...");
  
  const loadingId = setTimeout(() => {
    console.log("Loading complete!");
  }, duration);
  
  return loadingId; // Can be cancelled if needed
}

// PRACTICAL EXAMPLE 4 - Retry mechanism with exponential backoff
async function retryWithBackoff(fn, maxRetries = 3) {
  let lastError;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      console.log(`Attempt ${i + 1}/${maxRetries}`);
      return await fn();
    } catch (error) {
      lastError = error;
      const delay = Math.pow(2, i) * 1000; // 1s, 2s, 4s
      console.log(`Retrying in ${delay}ms...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }
  
  throw lastError;
}

// PRACTICAL EXAMPLE 5 - setInterval with counter
let counter3 = 0;
const intervalId = setInterval(() => {
  counter3++;
  console.log(`Interval counter: ${counter3}`);
  
  if (counter3 >= 3) {
    clearInterval(intervalId);
  }
}, 1000);

// PRACTICAL EXAMPLE 6 - Recursive setTimeout (better than setInterval)
let count = 0;
function recursiveTimeout() {
  count++;
  console.log(`Recursive timeout: ${count}`);
  
  if (count < 3) {
    setTimeout(recursiveTimeout, 1000);
  }
}

// recursiveTimeout();

// PRACTICAL EXAMPLE 7 - setTimeout with 0 - defer to event loop
console.log("Start");
setTimeout(() => console.log("Deferred"), 0);
console.log("End");

// PRACTICAL EXAMPLE 8 - Animation loop
function animateElement() {
  let position = 0;
  
  function animate() {
    position += 10;
    console.log(`Element at position: ${position}`);
    
    if (position < 100) {
      setTimeout(animate, 100);
    }
  }
  
  animate();
}

// animateElement();


// ============================================
// 7. HIGHER-ORDER FUNCTIONS
// ============================================
console.log("\n--- HIGHER-ORDER FUNCTIONS WITH PRACTICAL EXAMPLES ---");

// A higher-order function is a function that:
// 1. Takes one or more functions as arguments, OR
// 2. Returns a function

// Takes function as argument
function applyOperation(a, b, operation) {
  return operation(a, b);
}

console.log(applyOperation(5, 3, (x, y) => x + y)); // 8
console.log(applyOperation(5, 3, (x, y) => x - y)); // 2
console.log(applyOperation(5, 3, (x, y) => x * y)); // 15

// Returns a function
function createAdder(x) {
  return function(y) {
    return x + y;
  };
}

const add5 = createAdder(5);
console.log(add5(10)); // 15

// PRACTICAL EXAMPLE 1 - Request validator
function createValidator(rules) {
  return function(data) {
    const errors = [];
    
    for (const [field, validate] of Object.entries(rules)) {
      const error = validate(data[field]);
      if (error) {
        errors.push(`${field}: ${error}`);
      }
    }
    
    return errors;
  };
}

const userValidator = createValidator({
  email: (email) => !email?.includes("@") ? "Invalid email" : null,
  age: (age) => age < 18 ? "Must be 18 or older" : null,
  password: (pwd) => pwd?.length < 8 ? "Password must be at least 8 characters" : null
});

const validationErrors = userValidator({
  email: "john",
  age: 16,
  password: "123"
});
console.log(validationErrors);

// PRACTICAL EXAMPLE 2 - Event handler wrapper
function withLogging(handler) {
  return function(...args) {
    console.log("Handler called with:", args);
    const result = handler(...args);
    console.log("Handler result:", result);
    return result;
  };
}

const handleClick = withLogging(() => "Button clicked!");
// handleClick();

// PRACTICAL EXAMPLE 3 - Authentication wrapper
function requireAuth(fn) {
  return function(user, ...args) {
    if (!user || !user.isAuthenticated) {
      console.log("Access denied: User not authenticated");
      return;
    }
    return fn(user, ...args);
  };
}

const accessUserData = requireAuth((user) => {
  return `User ${user.name} data accessed`;
});

// accessUserData(null); // Access denied
// accessUserData({ name: "John", isAuthenticated: true }); // Success

// PRACTICAL EXAMPLE 4 - Performance monitoring
function withPerformanceMonitor(fn) {
  return function(...args) {
    const start = performance.now();
    const result = fn(...args);
    const end = performance.now();
    console.log(`Function executed in ${(end - start).toFixed(2)}ms`);
    return result;
  };
}

const slowFunction = withPerformanceMonitor(() => {
  let sum = 0;
  for (let i = 0; i < 1000000; i++) {
    sum += i;
  }
  return sum;
});

slowFunction();

// Array methods are higher-order functions
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((x) => x * 2);
const evens = numbers.filter((x) => x % 2 === 0);
const sum = numbers.reduce((acc, x) => acc + x, 0);

console.log("Doubled:", doubled);
console.log("Evens:", evens);
console.log("Sum:", sum);


// ============================================
// 8. CALLBACK FUNCTIONS
// ============================================
console.log("\n--- CALLBACK FUNCTIONS WITH PRACTICAL EXAMPLES ---");

// A callback is a function passed as an argument to another function

function processUserData(userId, callback) {
  setTimeout(() => {
    const user = { id: userId, name: "John" };
    callback(user);
  }, 1000);
}

// Callback usage
processUserData(1, (user) => {
  console.log("User received:", user);
});

// PRACTICAL EXAMPLE 1 - File processing with callback
function readFile(filename, callback) {
  console.log(`Reading file: ${filename}`);
  setTimeout(() => {
    const content = `Content of ${filename}`;
    callback(null, content);
  }, 1000);
}

function processFile(filename, callback) {
  readFile(filename, (error, content) => {
    if (error) {
      callback(error);
    } else {
      const processed = content.toUpperCase();
      callback(null, processed);
    }
  });
}

// processFile("data.txt", (error, result) => {
//   if (error) {
//     console.log("Error:", error);
//   } else {
//     console.log("Processed:", result);
//   }
// });

// PRACTICAL EXAMPLE 2 - Array iteration callback
function forEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i);
  }
}

forEach([10, 20, 30], (value, index) => {
  console.log(`Index ${index}: ${value}`);
});

// PRACTICAL EXAMPLE 3 - API request with callback
function fetchUser(userId, onSuccess, onError) {
  console.log("Fetching user...");
  setTimeout(() => {
    if (userId > 0) {
      onSuccess({ id: userId, name: "John Doe" });
    } else {
      onError("Invalid user ID");
    }
  }, 1000);
}

fetchUser(1,
  (user) => console.log("Success:", user),
  (error) => console.log("Error:", error)
);

// PRACTICAL EXAMPLE 4 - Event callback
function onClick(element, callback) {
  if (typeof window !== "undefined") {
    element.addEventListener("click", callback);
  } else {
    console.log("Click handler would be attached in browser");
  }
}

// PRACTICAL EXAMPLE 5 - Database query callback
function queryDatabase(sql, callback) {
  console.log("Executing query:", sql);
  setTimeout(() => {
    const results = [{ id: 1, name: "Record 1" }];
    callback(results);
  }, 500);
}

queryDatabase("SELECT * FROM users", (results) => {
  console.log("Query results:", results);
});

// Callback hell example (avoid this!)
function step1(callback) {
  setTimeout(() => {
    console.log("Step 1 complete");
    callback();
  }, 500);
}

function step2(callback) {
  setTimeout(() => {
    console.log("Step 2 complete");
    callback();
  }, 500);
}

// Instead, use Promises or async/await to avoid callback hell
// step1(() => {
//   step2(() => {
//     console.log("All steps complete");
//   });
// });


// ============================================
// 9. DESTRUCTURING
// ============================================
console.log("\n--- DESTRUCTURING WITH PRACTICAL EXAMPLES ---");

// Array destructuring
const [a, b, c] = [1, 2, 3];
console.log(a, b, c); // 1 2 3

const [first, , third] = [10, 20, 30];
console.log(first, third); // 10 30

const [head, ...rest] = [1, 2, 3, 4, 5];
console.log(head, rest); // 1 [2, 3, 4, 5]

// Object destructuring
const person = { name: "Alice", age: 25, city: "NYC" };
const { name, age, city } = person;
console.log(name, age, city); // Alice 25 NYC

// Renaming in destructuring
const { name: personName, age: personAge } = person;
console.log(personName, personAge); // Alice 25

// Default values
const { country = "USA" } = person;
console.log(country); // USA

// PRACTICAL EXAMPLE 1 - API response destructuring
const apiResponse = {
  status: 200,
  data: {
    id: 1,
    username: "johndoe",
    email: "john@example.com",
    profile: {
      firstName: "John",
      lastName: "Doe"
    }
  },
  timestamp: Date.now()
};

const { status, data: { username, email, profile: { firstName } } } = apiResponse;
console.log(`User: ${firstName} (@${username}), Status: ${status}`);

// PRACTICAL EXAMPLE 2 - Function parameter destructuring
function displayUser({ name, age, email = "no-email" }) {
  console.log(`${name} (${age}) - ${email}`);
}

displayUser({ name: "Alice", age: 30, email: "alice@example.com" });
displayUser({ name: "Bob", age: 25 }); // Uses default email

// PRACTICAL EXAMPLE 3 - Array destructuring in loops
const products = [
  { id: 1, name: "Laptop", price: 999 },
  { id: 2, name: "Phone", price: 599 },
  { id: 3, name: "Tablet", price: 399 }
];

for (const { name, price } of products) {
  console.log(`${name}: $${price}`);
}

// PRACTICAL EXAMPLE 4 - Swapping variables
let x = 10, y = 20;
[x, y] = [y, x];
console.log(`x: ${x}, y: ${y}`); // x: 20, y: 10

// PRACTICAL EXAMPLE 5 - Destructuring with rest parameter
const { id, ...userData } = {
  id: 1,
  name: "John",
  email: "john@example.com",
  age: 30
};
console.log("ID:", id);
console.log("User Data:", userData);

// PRACTICAL EXAMPLE 6 - Nested destructuring with defaults
const config = {
  database: {
    host: "localhost",
    port: 5432
  }
};

const { 
  database: { host, port = 3306, username = "admin" } 
} = config;
console.log(`Database: ${host}:${port} (User: ${username})`);


// ============================================
// 10. SPREAD & REST OPERATORS
// ============================================
console.log("\n--- SPREAD & REST OPERATORS WITH PRACTICAL EXAMPLES ---");

// Spread operator (...) - expands elements
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];
console.log(combined); // [1, 2, 3, 4, 5, 6]

// Spread for objects
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const mergedObj = { ...obj1, ...obj2 };
console.log(mergedObj); // { a: 1, b: 2, c: 3, d: 4 }

// Rest operator (...) - collects remaining arguments
function sum(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

console.log(sum(1, 2, 3, 4, 5)); // 15

// PRACTICAL EXAMPLE 1 - Cloning arrays and objects
const original = [1, 2, 3];
const clone = [...original];
clone.push(4);
console.log("Original:", original);    // [1, 2, 3]
console.log("Clone:", clone);          // [1, 2, 3, 4]

// PRACTICAL EXAMPLE 2 - Merging multiple objects
const user = { id: 1, name: "John" };
const permissions = { admin: true, edit: true };
const timestamp = { createdAt: Date.now() };

const userWithMeta = { ...user, ...permissions, ...timestamp };
console.log(userWithMeta);

// PRACTICAL EXAMPLE 3 - Override properties
const defaultSettings = { theme: "light", fontSize: 14, language: "en" };
const userSettings = { theme: "dark", fontSize: 16 };

const finalSettings = { ...defaultSettings, ...userSettings };
console.log(finalSettings);

// PRACTICAL EXAMPLE 4 - Rest parameters in functions
function greet(greeting, ...names) {
  console.log(`${greeting}, ${names.join(", ")}!`);
}

greet("Hello", "Alice", "Bob", "Charlie");

// PRACTICAL EXAMPLE 5 - API request builder
function makeRequest(endpoint, ...options) {
  console.log(`Requesting: ${endpoint}`);
  console.log("Options:", options);
}

makeRequest("/api/users", { method: "GET" }, { headers: { "Auth": "token" } });

// PRACTICAL EXAMPLE 6 - Immutable data manipulation
const todos = [
  { id: 1, text: "Learn JS", done: true },
  { id: 2, text: "Build app", done: false }
];

const newTodo = { id: 3, text: "Deploy", done: false };
const updatedTodos = [...todos, newTodo];

console.log("Original todos:", todos);
console.log("Updated todos:", updatedTodos);

// PRACTICAL EXAMPLE 7 - Function argument spreading
const numbers1 = [1, 5, 3, 9, 2];
console.log("Max:", Math.max(...numbers1));
console.log("Min:", Math.min(...numbers1));


// ============================================
// 11. ARRAY METHODS (MAP, FILTER, REDUCE)
// ============================================
console.log("\n--- ARRAY METHODS WITH PRACTICAL EXAMPLES ---");

const items = [1, 2, 3, 4, 5];

// map - transform each element
const squared = items.map((x) => x * x);
console.log("Squared:", squared); // [1, 4, 9, 16, 25]

// filter - keep elements that match condition
const evenNumbers = items.filter((x) => x % 2 === 0);
console.log("Even numbers:", evenNumbers); // [2, 4]

// reduce - combine all elements into single value
const product = items.reduce((acc, x) => acc * x, 1);
console.log("Product:", product); // 120

// find - return first matching element
const firstEven = items.find((x) => x % 2 === 0);
console.log("First even:", firstEven); // 2

// some - check if any element matches
const hasEven = items.some((x) => x % 2 === 0);
console.log("Has even:", hasEven); // true

// every - check if all elements match
const allPositive = items.every((x) => x > 0);
console.log("All positive:", allPositive); // true

// PRACTICAL EXAMPLE 1 - Student grade calculation
const students = [
  { name: "Alice", score: 85 },
  { name: "Bob", score: 72 },
  { name: "Charlie", score: 95 },
  { name: "Diana", score: 88 }
];

const studentGrades = students.map((student) => ({
  ...student,
  grade: student.score >= 90 ? "A" : student.score >= 80 ? "B" : "C"
}));

console.log("Student Grades:", studentGrades);

// PRACTICAL EXAMPLE 2 - Filter and reduce for statistics
const scores = [85, 72, 95, 88, 60, 78];
const passingScores = scores.filter((score) => score >= 70);
const averagePassingScore = passingScores.reduce((acc, score) => acc + score, 0) / passingScores.length;

console.log("Average passing score:", averagePassingScore.toFixed(2));

// PRACTICAL EXAMPLE 3 - Product inventory
const inventory = [
  { id: 1, name: "Laptop", stock: 5, price: 999 },
  { id: 2, name: "Mouse", stock: 0, price: 29 },
  { id: 3, name: "Keyboard", stock: 12, price: 79 },
  { id: 4, name: "Monitor", stock: 3, price: 299 }
];

const inStockProducts = inventory.filter((product) => product.stock > 0);
const totalValue = inStockProducts.reduce((acc, product) => acc + (product.stock * product.price), 0);

console.log("In Stock Products:", inStockProducts.length);
console.log("Total Inventory Value: $" + totalValue);

// PRACTICAL EXAMPLE 4 - Search functionality
const products = [
  { id: 1, name: "iPhone", category: "phone" },
  { id: 2, name: "iPad", category: "tablet" },
  { id: 3, name: "iMac", category: "computer" },
  { id: 4, name: "Samsung S23", category: "phone" }
];

function searchProducts(query, category) {
  return products
    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => !category || p.category === category);
}

console.log("Search 'i':", searchProducts("i"));
console.log("Search 'phone' category:", searchProducts("", "phone"));

// PRACTICAL EXAMPLE 5 - Grouping data with reduce
const orders = [
  { customer: "Alice", amount: 100 },
  { customer: "Bob", amount: 150 },
  { customer: "Alice", amount: 200 },
  { customer: "Charlie", amount: 75 }
];

const totalByCustomer = orders.reduce((acc, order) => {
  acc[order.customer] = (acc[order.customer] || 0) + order.amount;
  return acc;
}, {});

console.log("Total by Customer:", totalByCustomer);

// PRACTICAL EXAMPLE 6 - Chaining array methods
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const result = numbers
  .filter((n) => n % 2 === 0)        // [2, 4, 6, 8, 10]
  .map((n) => n * n)                  // [4, 16, 36, 64, 100]
  .reduce((acc, n) => acc + n, 0);   // 220

console.log("Chain result:", result);


// ============================================
// 12. THIS KEYWORD & BINDING
// ============================================
console.log("\n--- THIS KEYWORD & BINDING WITH PRACTICAL EXAMPLES ---");

// this in different contexts
const obj = {
  name: "Object",
  method() {
    console.log(this.name); // 'this' refers to obj
  }
};

obj.method(); // Output: Object

// call, apply, bind
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}

const person2 = { name: "Bob" };

// call - calls function immediately with specified this
console.log(greet.call(person2, "Hello", "!")); // Hello, Bob!

// apply - same as call but takes array of arguments
console.log(greet.apply(person2, ["Hi", "?"])); // Hi, Bob?

// bind - returns new function with bound this
const boundGreet = greet.bind(person2, "Hey");
console.log(boundGreet(".")); // Hey, Bob.

// PRACTICAL EXAMPLE 1 - Button click handler
class Button {
  constructor(name) {
    this.name = name;
    this.clickCount = 0;
  }
  
  handleClick() {
    this.clickCount++;
    console.log(`${this.name} clicked ${this.clickCount} times`);
  }
}

const button = new Button("Submit");
// Without bind, 'this' would be undefined in event handler
const boundHandler = button.handleClick.bind(button);
// boundHandler();

// PRACTICAL EXAMPLE 2 - Array method context
const userAccount = {
  owner: "Alice",
  balance: 1000,
  transactions: [100, -50, 200, -30],
  
  calculateTotal() {
    return this.transactions.reduce((sum, t) => sum + t, this.balance);
  }
};

console.log("Account total:", userAccount.calculateTotal());

// PRACTICAL EXAMPLE 3 - setTimeout with this
const timer = {
  name: "Timer",
  seconds: 5,
  
  start() {
    let countdown = this.seconds;
    const interval = setInterval(() => {
      console.log(`${this.name}: ${countdown}...`);
      countdown--;
      if (countdown < 0) {
        clearInterval(interval);
        console.log("Time's up!");
      }
    }, 1000);
  }
};

// timer.start();

// PRACTICAL EXAMPLE 4 - Function borrowing
const person1 = {
  firstName: "Alice",
  lastName: "Smith",
  
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};

const person3 = {
  firstName: "Bob",
  lastName: "Jones"
};

// Borrow method from person1 for person3
console.log(person1.fullName.call(person3)); // Bob Jones

// PRACTICAL EXAMPLE 5 - Array utility with call
const numbers = [10, 20, 5, 15, 3];

// Use Math.max with array using call
const max = Math.max.apply(null, numbers);
const min = Math.min.apply(null, numbers);

console.log("Max:", max, "Min:", min);


// ============================================
// 13. PROTOTYPE & INHERITANCE
// ============================================
console.log("\n--- PROTOTYPE & INHERITANCE WITH PRACTICAL EXAMPLES ---");

// Constructor function
function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function() {
  return `${this.name} makes a sound`;
};

const dog = new Animal("Dog");
console.log(dog.speak()); // Dog makes a sound

// Prototype chain
function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}

Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.bark = function() {
  return `${this.name} barks`;
};

const myDog = new Dog("Buddy", "Golden");
console.log(myDog.speak()); // Buddy makes a sound
console.log(myDog.bark()); // Buddy barks

// PRACTICAL EXAMPLE 1 - Vehicle hierarchy
function Vehicle(brand, model) {
  this.brand = brand;
  this.model = model;
}

Vehicle.prototype.getInfo = function() {
  return `${this.brand} ${this.model}`;
};

function Car(brand, model, doors) {
  Vehicle.call(this, brand, model);
  this.doors = doors;
}

Car.prototype = Object.create(Vehicle.prototype);
Car.prototype.constructor = Car;

Car.prototype.getFullInfo = function() {
  return `${this.getInfo()} (${this.doors} doors)`;
};

const myCar = new Car("Toyota", "Camry", 4);
console.log(myCar.getFullInfo());

// PRACTICAL EXAMPLE 2 - Shape inheritance
function Shape(color) {
  this.color = color;
}

Shape.prototype.describe = function() {
  return `A ${this.color} shape`;
};

function Circle(color, radius) {
  Shape.call(this, color);
  this.radius = radius;
}

Circle.prototype = Object.create(Shape.prototype);
Circle.prototype.getArea = function() {
  return Math.PI * this.radius * this.radius;
};

const circle = new Circle("red", 5);
console.log(circle.describe());
console.log("Area:", circle.getArea().toFixed(2));

// PRACTICAL EXAMPLE 3 - User and Admin inheritance
function User(username, email) {
  this.username = username;
  this.email = email;
  this.role = "user";
}

User.prototype.login = function() {
  console.log(`${this.username} logged in`);
};

function Admin(username, email, permissions) {
  User.call(this, username, email);
  this.role = "admin";
  this.permissions = permissions;
}

Admin.prototype = Object.create(User.prototype);
Admin.prototype.constructor = Admin;

Admin.prototype.manageUsers = function() {
  console.log(`${this.username} is managing users`);
};

const admin = new Admin("admin", "admin@example.com", ["edit", "delete"]);
admin.login();
admin.manageUsers();


// ============================================
// 14. CLASSES
// ============================================
console.log("\n--- CLASSES WITH PRACTICAL EXAMPLES ---");

class Vehicle {
  constructor(brand) {
    this.brand = brand;
  }
  
  honk() {
    return `${this.brand} honks`;
  }
}

class Car extends Vehicle {
  constructor(brand, model) {
    super(brand);
    this.model = model;
  }
  
  drive() {
    return `${this.brand} ${this.model} is driving`;
  }
}

const myCar = new Car("Toyota", "Camry");
console.log(myCar.honk()); // Toyota honks
console.log(myCar.drive()); // Toyota Camry is driving

// PRACTICAL EXAMPLE 1 - Bank account class
class BankAccount {
  #balance = 0; // Private field
  
  constructor(accountNumber, initialBalance = 0) {
    this.accountNumber = accountNumber;
    this.#balance = initialBalance;
    this.transactions = [];
  }
  
  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.#balance += amount;
    this.transactions.push({ type: "deposit", amount });
    console.log(`Deposited: $${amount}, New Balance: $${this.#balance}`);
  }
  
  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    this.transactions.push({ type: "withdraw", amount });
    console.log(`Withdrawn: $${amount}, New Balance: $${this.#balance}`);
  }
  
  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount("123456", 1000);
account.deposit(500);
account.withdraw(200);
console.log("Account Balance:", account.getBalance());

// PRACTICAL EXAMPLE 2 - Product inventory
class Product {
  constructor(id, name, price, stock) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.stock = stock;
  }
  
  buy(quantity) {
    if (quantity > this.stock) {
      throw new Error("Not enough stock");
    }
    this.stock -= quantity;
    return quantity * this.price;
  }
  
  restock(quantity) {
    this.stock += quantity;
    console.log(`Restocked ${quantity} units of ${this.name}`);
  }
  
  getInfo() {
    return `${this.name} - $${this.price} (${this.stock} in stock)`;
  }
}

const laptop = new Product(1, "Laptop", 999, 5);
console.log(laptop.getInfo());
const cost = laptop.buy(2);
console.log(`Purchased for: $${cost}`);

// PRACTICAL EXAMPLE 3 - Task manager
class Task {
  constructor(id, title, description) {
    this.id = id;
    this.title = title;
    this.description = description;
    this.completed = false;
    this.createdAt = new Date();
  }
  
  complete() {
    this.completed = true;
    console.log(`Task "${this.title}" marked as complete`);
  }
  
  getStatus() {
    return this.completed ? "✓ Complete" : "○ Pending";
  }
}

class TaskList {
  constructor() {
    this.tasks = [];
    this.nextId = 1;
  }
  
  addTask(title, description) {
    const task = new Task(this.nextId++, title, description);
    this.tasks.push(task);
    return task;
  }
  
  getTasks() {
    return this.tasks;
  }
  
  getCompletedCount() {
    return this.tasks.filter((t) => t.completed).length;
  }
  
  getPendingCount() {
    return this.tasks.filter((t) => !t.completed).length;
  }
}

const myTasks = new TaskList();
myTasks.addTask("Learn JS", "Study closures and async");
myTasks.addTask("Build project", "Create a web app");
myTasks.tasks[0].complete();

console.log("Completed:", myTasks.getCompletedCount());
console.log("Pending:", myTasks.getPendingCount());


// ============================================
// 15. ERROR HANDLING (TRY-CATCH-FINALLY)
// ============================================
console.log("\n--- ERROR HANDLING WITH PRACTICAL EXAMPLES ---");

function divide(a, b) {
  try {
    if (b === 0) {
      throw new Error("Cannot divide by zero");
    }
    return a / b;
  } catch (error) {
    console.log("Error caught:", error.message);
    return null;
  } finally {
    console.log("Division operation completed");
  }
}

divide(10, 2); // 5
divide(10, 0); // Error caught

// PRACTICAL EXAMPLE 1 - JSON parsing with error handling
function parseJSON(jsonString) {
  try {
    const data = JSON.parse(jsonString);
    return data;
  } catch (error) {
    console.log("Invalid JSON:", error.message);
    return null;
  }
}

const validJSON = '{"name": "John", "age": 30}';
const invalidJSON = '{name: "John"}';

console.log("Valid parse:", parseJSON(validJSON));
console.log("Invalid parse:", parseJSON(invalidJSON));

// PRACTICAL EXAMPLE 2 - File reading with error handling
function readFile(filename) {
  try {
    // Simulating file read
    if (filename.length === 0) {
      throw new Error("Filename cannot be empty");
    }
    console.log(`Reading file: ${filename}`);
    return `Content of ${filename}`;
  } catch (error) {
    console.log("File error:", error.message);
    return "";
  } finally {
    console.log("File operation finished");
  }
}

readFile("data.txt");
readFile("");

// PRACTICAL EXAMPLE 3 - API response validation
function validateUser(userData) {
  try {
    if (!userData) {
      throw new Error("User data is required");
    }
    if (!userData.email) {
      throw new Error("Email is required");
    }
    if (!userData.email.includes("@")) {
      throw new Error("Invalid email format");
    }
    console.log("User validated successfully");
    return true;
  } catch (error) {
    console.log("Validation error:", error.message);
    return false;
  }
}

validateUser({ email: "john@example.com" });
validateUser({ email: "invalid-email" });

// PRACTICAL EXAMPLE 4 - Async error handling
async function fetchWithErrorHandling(userId) {
  try {
    if (userId <= 0) {
      throw new Error("Invalid user ID");
    }
    // Simulate API call
    const user = await new Promise((resolve) => {
      setTimeout(() => resolve({ id: userId, name: "John" }), 1000);
    });
    return user;
  } catch (error) {
    console.log("Fetch error:", error.message);
    return null;
  } finally {
    console.log("Fetch operation completed");
  }
}

// fetchWithErrorHandling(1);

// PRACTICAL EXAMPLE 5 - Custom error class
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function createUser(email, password) {
  try {
    if (!email || !email.includes("@")) {
      throw new ValidationError("Invalid email", "email");
    }
    if (password.length < 8) {
      throw new ValidationError("Password too short", "password");
    }
    console.log("User created successfully");
    return { email, passwordLength: password.length };
  } catch (error) {
    if (error instanceof ValidationError) {
      console.log(`${error.name} in ${error.field}: ${error.message}`);
    } else {
      console.log("Unexpected error:", error.message);
    }
  }
}

createUser("john@example.com", "password123");
createUser("invalid-email", "pass");


// ============================================
// 16. CALLBACK VS PROMISE VS ASYNC/AWAIT
// ============================================
console.log("\n--- CALLBACK VS PROMISE VS ASYNC/AWAIT ---");

// Callback approach
function fetchUserCallback(userId, callback) {
  setTimeout(() => {
    callback({ id: userId, name: "John" });
  }, 1000);
}

// Promise approach
function fetchUserPromise(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "John" });
    }, 1000);
  });
}

// Async/Await approach
async function fetchUserAsync(userId) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id: userId, name: "John" });
    }, 1000);
  });
}

// Usage comparison:
// Callback: fetchUserCallback(1, (user) => console.log(user));
// Promise: fetchUserPromise(1).then(user => console.log(user));
// Async/Await: const user = await fetchUserAsync(1);

// PRACTICAL EXAMPLE 1 - Sequential operations
function task1(callback) {
  setTimeout(() => {
    console.log("Task 1 complete");
    callback("result1");
  }, 500);
}

function task2(input, callback) {
  setTimeout(() => {
    console.log("Task 2 complete with:", input);
    callback("result2");
  }, 500);
}

function task3(input, callback) {
  setTimeout(() => {
    console.log("Task 3 complete with:", input);
    callback("final result");
  }, 500);
}

// Callback hell (hard to read)
// task1((r1) => {
//   task2(r1, (r2) => {
//     task3(r2, (r3) => {
//       console.log("All done:", r3);
//     });
//   });
// });

// Promise chain (better)
function promiseTask1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Promise Task 1");
      resolve("result1");
    }, 500);
  });
}

function promiseTask2(input) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Promise Task 2 with:", input);
      resolve("result2");
    }, 500);
  });
}

// promiseTask1()
//   .then((r1) => promiseTask2(r1))
//   .then((r2) => console.log("All done:", r2));

// Async/Await (cleanest)
async function executeSequentially() {
  try {
    const r1 = await promiseTask1();
    const r2 = await promiseTask2(r1);
    console.log("Async all done:", r2);
  } catch (error) {
    console.log("Error:", error);
  }
}

// executeSequentially();

// PRACTICAL EXAMPLE 2 - Error handling comparison
function fetchWithErrorCallback(userId, onSuccess, onError) {
  setTimeout(() => {
    if (userId > 0) {
      onSuccess({ id: userId, name: "John" });
    } else {
      onError("Invalid user ID");
    }
  }, 500);
}

function fetchWithErrorPromise(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: "John" });
      } else {
        reject("Invalid user ID");
      }
    }, 500);
  });
}

async function fetchWithErrorAsync(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (userId > 0) {
        resolve({ id: userId, name: "John" });
      } else {
        reject("Invalid user ID");
      }
    }, 500);
  });
}

// Callback error handling
// fetchWithErrorCallback(1,
//   (user) => console.log("User:", user),
//   (error) => console.log("Error:", error)
// );

// Promise error handling
// fetchWithErrorPromise(1)
//   .then((user) => console.log("User:", user))
//   .catch((error) => console.log("Error:", error));

// Async/Await error handling
// async function handleFetch() {
//   try {
//     const user = await fetchWithErrorAsync(1);
//     console.log("User:", user);
//   } catch (error) {
//     console.log("Error:", error);
//   }
// }
// handleFetch();


// ============================================
// 17. DEBOUNCING & THROTTLING
// ============================================
console.log("\n--- DEBOUNCING & THROTTLING WITH PRACTICAL EXAMPLES ---");

// Debounce - delay function execution until after a specified time has passed
function debounce(fn, delay) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// Throttle - limit function execution to at most once per specified time
function throttle(fn, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      fn(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

const debouncedSearch = debounce((query) => {
  console.log("Searching for:", query);
}, 500);

const throttledScroll = throttle(() => {
  console.log("Scroll event");
}, 1000);

// debouncedSearch("js");
// throttledScroll();

// PRACTICAL EXAMPLE 1 - Search input debouncing
function handleSearchInput(query) {
  console.log("API call for search:", query);
}

const debouncedSearchInput = debounce(handleSearchInput, 300);

// Simulate user typing
// debouncedSearchInput("j");
// debouncedSearchInput("ja");
// debouncedSearchInput("jav");
// debouncedSearchInput("java");
// Only the last call will be executed after 300ms

// PRACTICAL EXAMPLE 2 - Window resize throttling
function handleResize() {
  const width = 1024;
  const height = 768;
  console.log(`Window resized: ${width}x${height}`);
}

const throttledResize = throttle(handleResize, 1000);

// handleResize is called at most once per second
// window.addEventListener("resize", throttledResize);

// PRACTICAL EXAMPLE 3 - Form validation debouncing
function validateEmail(email) {
  const isValid = email.includes("@");
  console.log(`Email ${email}: ${isValid ? "valid" : "invalid"}`);
}

const debouncedValidation = debounce(validateEmail, 500);

// debouncedValidation("john");
// debouncedValidation("john@");
// debouncedValidation("john@example.com");

// PRACTICAL EXAMPLE 4 - Auto-save debouncing
function autoSave(content) {
  console.log("Saving content:", content.substring(0, 50) + "...");
}

const debouncedAutoSave = debounce(autoSave, 2000);

// User types content
// debouncedAutoSave("Chapter 1: Introduction...");
// debouncedAutoSave("Chapter 1: Introduction to JavaScript...");
// debouncedAutoSave("Chapter 1: Introduction to JavaScript Advanced Topics...");
// Only saves once after user stops typing for 2 seconds

// PRACTICAL EXAMPLE 5 - Click button debouncing
function submitForm() {
  console.log("Form submitted");
}

const debouncedSubmit = debounce(submitForm, 500);

// Prevents multiple submissions from rapid clicks
// button.addEventListener("click", debouncedSubmit);


// ============================================
// 18. MEMOIZATION (CACHING)
// ============================================
console.log("\n--- MEMOIZATION WITH PRACTICAL EXAMPLES ---");

// Memoization caches function results to avoid recalculation
function memoize(fn) {
  const cache = {};
  
  return function(...args) {
    const key = JSON.stringify(args);
    
    if (key in cache) {
      console.log("Returning cached result for:", args);
      return cache[key];
    }
    
    console.log("Calculating result for:", args);
    const result = fn(...args);
    cache[key] = result;
    return result;
  };
}

function expensiveCalculation(n) {
  return n * n;
}

const memoizedCalculation = memoize(expensiveCalculation);

console.log(memoizedCalculation(5)); // Calculating result for: [5] => 25
console.log(memoizedCalculation(5)); // Returning cached result for: [5] => 25

// PRACTICAL EXAMPLE 1 - Fibonacci with memoization
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function memoizeFibonacci() {
  const cache = {};
  
  return function fib(n) {
    if (n in cache) {
      console.log("Using cached value for fib(" + n + ")");
      return cache[n];
    }
    
    let result;
    if (n <= 1) {
      result = n;
    } else {
      result = fib(n - 1) + fib(n - 2);
    }
    
    cache[n] = result;
    return result;
  };
}

const memoFib = memoizeFibonacci();
console.log("Fibonacci(6):", memoFib(6));
console.log("Fibonacci(6) again:", memoFib(6)); // Uses cache

// PRACTICAL EXAMPLE 2 - API response caching
function cacheAPIResponse() {
  const cache = {};
  
  return function fetchUser(userId) {
    if (userId in cache) {
      console.log("Returning cached user data");
      return cache[userId];
    }
    
    console.log("Fetching user from API...");
    const userData = { id: userId, name: "User" + userId };
    cache[userId] = userData;
    return userData;
  };
}

const cachedFetch = cacheAPIResponse();
console.log(cachedFetch(1));
console.log(cachedFetch(1)); // From cache

// PRACTICAL EXAMPLE 3 - Expensive DOM query caching
function createDOMCache() {
  const cache = {};
  
  return function querySelector(selector) {
    if (selector in cache) {
      console.log("Returning cached element for:", selector);
      return cache[selector];
    }
    
    console.log("Querying DOM for:", selector);
    const element = { selector, cached: true };
    cache[selector] = element;
    return element;
  };
}

const cachedQuery = createDOMCache();
cachedQuery(".button");
cachedQuery(".button"); // From cache

// PRACTICAL EXAMPLE 4 - Function composition with memoization
function createMemoizedAdd() {
  const cache = {};
  
  return function add(a, b) {
    const key = `${a},${b}`;
    if (key in cache) {
      console.log("Using cached result for add(" + a + "," + b + ")");
      return cache[key];
    }
    
    console.log("Computing add(" + a + "," + b + ")");
    const result = a + b;
    cache[key] = result;
    return result;
  };
}

const memoAdd = createMemoizedAdd();
console.log(memoAdd(5, 3));
console.log(memoAdd(5, 3)); // From cache


// ============================================
// 19. EVENT LOOP & MICROTASKS
// ============================================
console.log("\n--- EVENT LOOP & MICROTASKS WITH PRACTICAL EXAMPLES ---");

// JavaScript runs on a single thread with an event loop
// Microtasks (Promises) have higher priority than macrotasks (setTimeout)

console.log("Start");

setTimeout(() => console.log("setTimeout (macrotask)"), 0);

Promise.resolve()
  .then(() => console.log("Promise (microtask)"));

console.log("End");

// Output order:
// Start
// End
// Promise (microtask)
// setTimeout (macrotask)

// PRACTICAL EXAMPLE 1 - Understanding execution order
console.log("\n--- Execution Order Example ---");
console.log("1. Synchronous");

setTimeout(() => {
  console.log("2. Macrotask (setTimeout)");
}, 0);

Promise.resolve()
  .then(() => console.log("3. Microtask (Promise)"))
  .then(() => console.log("4. Microtask (Promise chain)"));

queueMicrotask(() => {
  console.log("5. queueMicrotask");
});

console.log("6. Synchronous");

// PRACTICAL EXAMPLE 2 - Multiple promises and timeouts
console.log("\n--- Promise and setTimeout ordering ---");

setTimeout(() => console.log("A: setTimeout"), 0);
Promise.resolve().then(() => console.log("B: Promise 1"));
Promise.resolve().then(() => console.log("C: Promise 2"));
setTimeout(() => console.log("D: setTimeout"), 0);

// Output: B, C, A, D

// PRACTICAL EXAMPLE 3 - Nested microtasks and macrotasks
console.log("\n--- Nested Example ---");

console.log("Script start");

setTimeout(() => {
  console.log("setTimeout 1");
  Promise.resolve().then(() => console.log("Promise inside setTimeout"));
}, 0);

Promise.resolve()
  .then(() => {
    console.log("Promise 1");
    setTimeout(() => console.log("setTimeout inside Promise"), 0);
  })
  .then(() => console.log("Promise 2"));

console.log("Script end");

// Output:
// Script start
// Script end
// Promise 1
// Promise 2
// setTimeout 1
// Promise inside setTimeout
// setTimeout inside Promise

// PRACTICAL EXAMPLE 4 - async/await execution order
console.log("\n--- async/await execution order ---");

async function example() {
  console.log("Async: before await");
  await Promise.resolve();
  console.log("Async: after await");
}

console.log("Before async");
example();
console.log("After async");

// Output:
// Before async
// Async: before await
// After async
// Async: after await


// ============================================
// 20. MODULES (IMPORT/EXPORT)
// ============================================
console.log("\n--- MODULES (IMPORT/EXPORT) ---");

// This is a single file, but modules work like this:
// export const myFunction = () => {};
// export default MyClass;

// And imported like:
// import MyClass, { myFunction } from './module.js';

// For this file, we can export everything at the end if needed
// module.exports = { /* all functions */ };

// PRACTICAL EXAMPLE 1 - Math utility module structure
// FILE: mathUtils.js
// export function add(a, b) {
//   return a + b;
// }
// 
// export function subtract(a, b) {
//   return a - b;
// }
// 
// export function multiply(a, b) {
//   return a * b;
// }

// USAGE in another file:
// import { add, subtract, multiply } from './mathUtils.js';
// console.log(add(5, 3));

// PRACTICAL EXAMPLE 2 - Default export with named exports
// FILE: apiClient.js
// class APIClient {
//   constructor(baseURL) {
//     this.baseURL = baseURL;
//   }
//   
//   async fetch(endpoint) {
//     return `GET ${this.baseURL}/${endpoint}`;
//   }
// }
//
// export const createClient = (url) => new APIClient(url);
// export default APIClient;

// USAGE:
// import APIClient, { createClient } from './apiClient.js';
// const client = new APIClient('https://api.example.com');
// const client2 = createClient('https://api.example.com');

// PRACTICAL EXAMPLE 3 - Re-exporting from modules
// FILE: index.js (barrel export)
// export { add, subtract, multiply } from './mathUtils.js';
// export { formatDate, parseDate } from './dateUtils.js';
// export { validate, sanitize } from './validation.js';

// USAGE in app:
// import { add, formatDate, validate } from './index.js';

// PRACTICAL EXAMPLE 4 - Organizing features into modules
/*
Project structure:
  src/
    utils/
      math.js
      string.js
      date.js
    api/
      client.js
      endpoints.js
    components/
      Button.js
      Card.js
    app.js

// app.js
import { add, multiply } from './utils/math.js';
import { capitalize, truncate } from './utils/string.js';
import APIClient from './api/client.js';
import Button from './components/Button.js';

// Usage
const result = add(5, 3);
*/

// PRACTICAL EXAMPLE 5 - CommonJS module pattern (for Node.js)
// FILE: logger.js
// const levels = {
//   INFO: 'INFO',
//   ERROR: 'ERROR',
//   WARN: 'WARN'
// };
//
// function log(level, message) {
//   console.log(`[${level}] ${message}`);
// }
//
// module.exports = {
//   log,
//   levels,
//   info: (msg) => log(levels.INFO, msg),
//   error: (msg) => log(levels.ERROR, msg),
//   warn: (msg) => log(levels.WARN, msg)
// };

// USAGE:
// const logger = require('./logger.js');
// logger.info('Application started');
// logger.error('An error occurred');

// PRACTICAL EXAMPLE 6 - Namespace pattern (avoiding global pollution)
const MyApp = (() => {
  const private_var = "private";
  
  const publicAPI = {
    publicMethod() {
      return private_var;
    },
    
    utils: {
      helper() {
        return "helper function";
      }
    }
  };
  
  return publicAPI;
})();

console.log(MyApp.publicMethod());
console.log(MyApp.utils.helper());


// ============================================
// SUMMARY
// ============================================
console.log("\n=== JAVASCRIPT CONCEPTS COVERED ===");
console.log("1. Closures - Functions with access to outer scope");
console.log("2. Promises - Handle async operations");
console.log("3. Async/Await - Cleaner async syntax");
console.log("4. Currying - Transform functions to take one argument at a time");
console.log("5. Composition - Combine functions");
console.log("6. setTimeout - Delayed execution");
console.log("7. Higher-Order Functions - Functions that work with other functions");
console.log("8. Callbacks - Functions passed as arguments");
console.log("9. Destructuring - Extract values from arrays/objects");
console.log("10. Spread/Rest - Expand or collect arguments");
console.log("11. Array Methods - map, filter, reduce, etc.");
console.log("12. this Binding - call, apply, bind");
console.log("13. Prototype & Inheritance");
console.log("14. Classes");
console.log("15. Error Handling - try/catch/finally");
console.log("16. Callback vs Promise vs Async/Await comparison");
console.log("17. Debouncing & Throttling");
console.log("18. Memoization - Caching");
console.log("19. Event Loop & Microtasks");
console.log("20. Modules - Import/Export");
