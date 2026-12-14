// object destructuring
const student = { code: "65021284", fname: "Korawit", grade: "A" };
const { fname, grade } = student;
const { code: id, major = "CPE" } = student;  // rename + default
console.log(fname, grade, id, major);

// array destructuring
const [first, second, ...rest] = [10, 20, 30, 40];
// first = 10, second = 20, rest = [30, 40]
console.log(first, second, rest);

// swap without a temp variable
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b);   // 2 1

// in parameters – very common in Express/EJS code
const show = ({ fname, grade }) => `${fname}: ${grade}`;
console.log(show(student));   // Korawit: A
