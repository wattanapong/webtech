const fruits = { 0: "Apple", 1: "Papaya", 2: "Orange" };

for (const [key, value] of Object.entries(fruits)) {
  console.log(`fruits[${key}] = ${value}`);
}

for (const key in fruits) console.log(key);   // keys only

console.log(Object.keys(fruits));     // ["0", "1", "2"]
console.log(Object.values(fruits));   // ["Apple", "Papaya", "Orange"]
console.log(Object.entries(fruits));  // [["0","Apple"], ["1","Papaya"], …]
