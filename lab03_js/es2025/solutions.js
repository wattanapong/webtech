// CH4-1 slides 68–69 · Sample solutions for E1–E6
// Run: node solutions.js

// E1 FizzBuzz 1–30
for (let i = 1; i <= 30; i++) {
  const word = `${i % 3 === 0 ? "Fizz" : ""}${i % 5 === 0 ? "Buzz" : ""}`;
  console.log(word || i);
}

// E2 isLeapYear
const isLeapYear = y => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
console.log([2000, 2100, 2024].map(y => `${y}: ${isLeapYear(y)}`));

// E3 · scores (slide 69)
const scores = [78, 91, 45, 66];

const passed = scores.filter(s => s >= 50);
const avg = scores.reduce((a, s) => a + s, 0)
            / scores.length;
const grades = scores.map(s =>
  s >= 80 ? "A" : s >= 50 ? "P" : "F");

console.log(passed, avg.toFixed(2), grades);
// [78, 91, 66] 70.00 ['P','A','F','P']

// E4 destructuring + ?. + ??
const student = { code: "65021284", fname: "Korawit", grade: "A" };
const { fname, grade } = student;
console.log(fname, grade, student.address?.city ?? "-");

// E5 · BankAccount (slide 69)
class BankAccount {
  #balance = 0;
  deposit(amount) {
    if (amount <= 0)
      throw new Error("Bad amount");
    this.#balance += amount;
  }
  withdraw(amount) {
    if (amount > this.#balance)
      throw new Error("Insufficient funds");
    this.#balance -= amount;
  }
  get balance() { return this.#balance; }
}

const acc = new BankAccount();
acc.deposit(500);
try {
  acc.withdraw(1000);              // too large → throws
} catch (err) {
  console.log("Error:", err.message, "· balance =", acc.balance);
}

// E6 JSON round trip + export one function
const accounts = [{ owner: "Nida", balance: acc.balance }, { owner: "Korawit", balance: 0 }];
const text = JSON.stringify(accounts);
const back = JSON.parse(text);
console.log(text, back[0].owner);

// CommonJS export (this file has no "type": "module"):
module.exports = { isLeapYear };
// ES module version: export const isLeapYear = ...   (in a .mjs file or "type": "module")
