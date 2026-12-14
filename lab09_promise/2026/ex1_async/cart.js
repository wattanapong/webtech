// CH9 slide 54 · Storing objects with JSON
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem('cart')) ?? [];
  } catch {
    return [];                  // corrupted → empty
  }
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
}

// demo page (storage.html)
const out = document.querySelector('#out');
const show = () => { out.textContent = localStorage.getItem('cart') ?? '(empty)'; };

document.querySelector('#add').addEventListener('click', () => {
  const cart = loadCart();
  cart.push({ id: 101, name: 'Iced coffee', qty: 2 });
  saveCart(cart);
  // stored: '[{"id":101,"name":"Iced coffee","qty":2}]'
  show();
});
document.querySelector('#clear').addEventListener('click', () => {
  localStorage.removeItem('cart');
  show();
});
show();

// slide 53 · sessionStorage = same API, per tab; values are always strings
const step = Number(sessionStorage.getItem('step') ?? 0) + 1;
sessionStorage.setItem('step', step);
document.querySelector('#step').textContent = `${step} (reload = +1, new tab = 1)`;
