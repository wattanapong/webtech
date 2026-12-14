const rooms = ["A101", "B204", "C305"];

console.log(rooms.length);            // 3
console.log(rooms[0]);                // "A101"
console.log(rooms.at(-1));            // "C305"  (last item)
rooms.push("D410");                   // add to end
rooms.pop();                          // remove from end
console.log(rooms.includes("B204"));  // true
console.log(rooms.indexOf("C305"));   // 2
console.log(rooms.slice(0, 2));       // ["A101", "B204"]  (copy)
console.log(rooms.join(", "));        // "A101, B204, C305"

console.log([10, 9, 100].sort());                  // [10, 100, 9]  string sort!
console.log([10, 9, 100].sort((a, b) => a - b));   // [9, 10, 100]
