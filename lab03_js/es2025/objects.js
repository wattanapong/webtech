const name = "Nida", score = 0;
const s = {
  name, score,                     // shorthand = name: name
  greet() { return `Hi ${this.name}`; },  // method
};
console.log(s.greet());            // Hi Nida

const user = { profile: null };
console.log(user.profile?.email);  // undefined (no TypeError)
console.log(user.getPhoto?.());    // call only if it exists → undefined

// ?? : default only for null / undefined
console.log(s.score ?? 100);       // 0   (keeps 0)
console.log(s.score || 100);       // 100 (0 is falsy!)
const city = user.profile?.city ?? "unknown";
console.log(city);                 // unknown
