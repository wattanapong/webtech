function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function rollDice() {
  return new Promise((resolve, reject) => {
    const n = Math.ceil(Math.random() * 6);
    if (n > 1) resolve(n);
    else reject(new Error('Rolled a 1'));
  });
}

wait(500)
  .then(() => rollDice())          // return → chain continues
  .then((n) => console.log('Got', n))
  .catch((err) => console.error(err.message))
  .finally(() => console.log('done'));
