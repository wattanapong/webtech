// CH9 slide 10 · callbacks → callback hell → async/await
// Fake "database" functions so the slide code can run.
const db = {
  users: { 7: { id: 7, name: 'Nida' } },
  orders: { 7: [{ id: 101 }, { id: 102 }] },
  items: { 101: ['Iced coffee', 'Croissant'] },
};
const later = (fn) => setTimeout(fn, 100);
const handle = (err) => console.error('Error:', err.message);
const render = (user, orders, items) =>
  console.log(`${user.name}: ${orders.length} orders, first order has`, items);

// callback versions: (err, result)
function getUser(id, cb) { later(() => db.users[id] ? cb(null, db.users[id]) : cb(new Error('no user'))); }
function getOrders(userId, cb) { later(() => cb(null, db.orders[userId] ?? [])); }
function getItems(orderId, cb) { later(() => cb(null, db.items[orderId] ?? [])); }

const id = 7;

// nested callbacks (pyramid of doom)
getUser(id, (err, user) => {
  if (err) return handle(err);
  getOrders(user.id, (err, orders) => {
    if (err) return handle(err);
    getItems(orders[0].id, (err, items) => {
      if (err) return handle(err);
      render(user, orders, items);
    });
  });
});

// Promise versions of the same functions
const { promisify } = require('node:util');
const api = { getUser: promisify(getUser), getOrders: promisify(getOrders), getItems: promisify(getItems) };

// same logic with async/await
(async () => {
  try {
    const user = await api.getUser(id);
    const orders = await api.getOrders(user.id);
    const items = await api.getItems(orders[0].id);
    render(user, orders, items);
  } catch (err) {
    handle(err);   // one place for errors
  }
})();
