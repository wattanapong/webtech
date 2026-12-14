// classic for – declare the counter with let
for (let i = 0; i <= 12; i++) {
  console.log(`2 x ${i} = ${2 * i}`);
}

const fruits = ["Apple", "Papaya", "Orange", "Banana"];
for (const fruit of fruits) console.log(fruit);       // values
fruits.forEach((fruit, i) => console.log(i, fruit));  // + index

let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
