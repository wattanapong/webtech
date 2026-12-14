const n = 10, pi = 3.14, gt = "Hello";

// old: string concatenation
console.log("n = " + n + ", pi = " + pi + ", gt = " + gt);
// modern: template literal with backticks
console.log(`n = ${n}, pi = ${pi}, gt = ${gt}`);
console.log(`2 x 3 = ${2 * 3}`);        // any expression

const item = `<li class="p-2">${gt}</li>`;  // HTML snippets
console.log(item);

console.log(Number("42"));       // 42
console.log(parseInt("42px"));   // 42
console.log(Number("Hello"));    // NaN
console.log(String(3.14));       // "3.14"
console.log((0.1 + 0.2).toFixed(2));   // "0.30" (a string)
