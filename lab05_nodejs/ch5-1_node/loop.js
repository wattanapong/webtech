console.log("1 start");

setTimeout(() => console.log("4 timeout"), 0);
Promise.resolve().then(() => console.log("3 promise"));

console.log("2 end");
// Output: 1 start, 2 end, 3 promise, 4 timeout

// ❌ Blocking: every user waits 5 seconds
const stop = Date.now() + 5000;
while (Date.now() < stop) {}
// note: "3 promise" and "4 timeout" only appear AFTER the 5-second loop –
// nothing else can run while the call stack is busy
