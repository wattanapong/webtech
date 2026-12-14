// should use const by default; let only when the value changes
const name = "everyone";
const PI = 3.14159;
let count = 0;
count += 1;

const user = { name: "Somchai" };
user.name = "Somsak";      // OK: the object itself can change
// user = {};              // TypeError: Assignment to constant

const isLoggedIn = true;
console.log(typeof name, typeof count, typeof isLoggedIn);
// string number boolean
