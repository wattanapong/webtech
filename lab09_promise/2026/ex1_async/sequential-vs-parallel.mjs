// CH9 slide 22 · .mjs = ES module → top-level await works
const wait = (ms, v) =>
  new Promise((r) => setTimeout(() => r(v), ms));

// ✘ sequential – about 3 s
console.time('seq');
const a = await wait(1000, 'A');
const b = await wait(1000, 'B');
const c = await wait(1000, 'C');
console.timeEnd('seq');   // ~3000 ms

// ✔ parallel – about 1 s
console.time('par');
const [a2, b2, c2] = await Promise.all([
  wait(1000, 'A'), wait(1000, 'B'), wait(1000, 'C'),
]);
console.timeEnd('par');   // ~1000 ms
console.log(a, b, c, a2, b2, c2);
