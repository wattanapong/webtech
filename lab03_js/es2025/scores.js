const scores = [
  { name: "Korawit", score: 78 },
  { name: "Kamonapar", score: 91 },
  { name: "Nida", score: 45 },
];
const names = scores.map(s => s.name);
const passed = scores.filter(s => s.score >= 50);   // 2 items
const total = scores.reduce((sum, s) => sum + s.score, 0); // 214
const avg = total / scores.length;                  // 71.33…
const top = scores.find(s => s.score > 90);         // Kamonapar
const allPass = scores.every(s => s.score >= 50);   // false
console.log(names, passed.length, total, avg, top.name, allPass);

// chaining: names of students who passed, A–Z
const list = scores.filter(s => s.score >= 50).map(s => s.name).sort();
console.log(list);   // [ 'Kamonapar', 'Korawit' ]
