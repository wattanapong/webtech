const add = (a, b) => a + b;          // implicit return
const square = x => x * x;            // one param: () optional
const greet = (name = "Guest") => `Hello ${name}`;   // default
const sum = (...nums) => nums.reduce((s, n) => s + n, 0); // rest
const makeUser = name => ({ name, role: "member" }); // object

console.log(add(2, 3));       // 5
console.log(square(4));       // 16
console.log(greet());         // Hello Guest
console.log(sum(1, 2, 3));    // 6
console.log(makeUser("Nida")); // { name: 'Nida', role: 'member' }
