const temp = 26;
const raining = false;

if (raining) {
  console.log("Raining");
} else if (temp >= 25 && temp <= 27) {
  console.log("Good weather");
} else {
  console.log("Check again");
}

const label = raining ? "Raining" : "Dry";   // ternary
console.log(label);

switch (new Date().getDay()) {
  case 0: case 6: console.log("Weekend"); break;
  default: console.log("Weekday – class on Wednesday!");
}
