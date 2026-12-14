console.log('1 start');

setTimeout(() => console.log('4 timeout (task)'), 0);

Promise.resolve().then(() => console.log('3 then (microtask)'));

console.log('2 end');

// Output:
// 1 start
// 2 end
// 3 then (microtask)
// 4 timeout (task)
