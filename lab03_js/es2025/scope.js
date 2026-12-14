// CH4-1 slides 22–23: let / var and scope

// ❌ This throws a SyntaxError because `let x` was already declared
// (uncomment to try – the whole file then refuses to run)
// function badExample() {
//     let x = 10;   // first declaration
//     let x = 20;   // <-- duplicate declaration → ERROR
// }
// badExample();   // → SyntaxError: Identifier 'x' has already been declared

// ✅
function GoodExample() {
    let x = 10;   // first declaration

    x = 20;  // change value of x
    console.log("GoodExample x =", x);
}

GoodExample();

// let is block-scoped: y does not exist outside { }
{
    let y = 3;
}
function innerLet() {
    try {
        console.log(y); // ❌ ReferenceError: y is not defined here
    } catch (err) {
        console.log(err.name + ":", err.message);
    }
}
innerLet();

// var ignores the block { } – z is still visible outside
{
    var z = 4;
}
function innerVar() {
    console.log(z); // ✅ Works – var is not block-scoped
}
innerVar();
