import Calculator, { PI, area }
  from "./math.js";

console.log(PI, area(2));
const calc = new Calculator();
console.log(calc.add(2, 3));

// Node: package.json "type": "module"
// browser: <script type="module">
