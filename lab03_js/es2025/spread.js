const a = [1, 2];
const b = [...a, 3, 4];           // [1, 2, 3, 4]   copy + add
const max = Math.max(...b);       // 4
console.log(b, max);

const base = { theme: "light", lang: "th" };
const settings = { ...base, theme: "dark" };  // override
// { theme: "dark", lang: "th" }   – base unchanged
console.log(settings, base);

// spread = shallow copy; nested objects are shared!
const user = { name: "Nida", address: { city: "Phayao" } };
const shallow = { ...user };
const deep = structuredClone(user);   // deep copy
deep.address.city = "Chiang Mai";     // user unchanged
console.log(user.address.city, deep.address.city);   // Phayao Chiang Mai
shallow.address.city = "Lampang";     // shared object → user changes too!
console.log(user.address.city);       // Lampang
