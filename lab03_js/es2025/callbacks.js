// a function that takes a function = higher-order function
const repeat = (n, action) => {
  for (let i = 0; i < n; i++) action(i);
};
repeat(3, i => console.log(`round ${i}`));

// the browser / Node calls your callback later
setTimeout(() => console.log("1 second later"), 1000);

const isLeapYear = y =>
  (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

console.log([2000, 2100, 2024].map(isLeapYear));
// [ true, false, true ]
