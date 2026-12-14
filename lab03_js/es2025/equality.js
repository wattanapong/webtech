// == converts types first (loose) – avoid
console.log(0 == "0");            // true
console.log(0 == "");             // true
console.log(null == undefined);   // true

// === compares value AND type (strict) – use this
console.log(0 === "0");           // false
console.log(1 === 1);             // true
console.log("a" !== "b");         // true

console.log(NaN === NaN);         // false → use Number.isNaN(x)
console.log(Number.isNaN(NaN));   // true
