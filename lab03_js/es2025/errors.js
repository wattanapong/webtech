function divide(a, b) {
  if (b === 0) throw new Error("Division by zero");
  return a / b;
}

try {
  console.log(divide(10, 2));   // 5
  console.log(divide(1, 0));    // throws → jumps to catch
  console.log("never printed");
} catch (err) {
  console.error("Error:", err.message);
} finally {
  console.log("done");          // always runs
}
