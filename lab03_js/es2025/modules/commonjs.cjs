// CH4-1 slide 64: the same idea in CommonJS (older Node style)
// .cjs = always CommonJS, even when package.json says "type": "module"
const PI = 3.14159;
function area(r) { return PI * r ** 2; }
module.exports = { PI, area };

if (require.main === module) {
  const { area: a } = require("./commonjs.cjs");
  console.log(a(2));
}
