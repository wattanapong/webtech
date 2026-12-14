class Circle {
  #radius;                     // private field (ES2022)
  static count = 0;            // static field

  constructor(name, radius) {
    this.name = name;
    this.#radius = radius;
    Circle.count++;
  }
  get area() {                 // getter: c.area
    return Math.PI * this.#radius ** 2;
  }
  toString() { return `${this.name} (r=${this.#radius})`; }
}
const c = new Circle("my circle", 2);
console.log(c.area.toFixed(2), `${c}`, Circle.count);
// 12.57 my circle (r=2) 1
