const express = require('express');
const path = require('node:path');
const pool = require('./libs/mysql');

const app = express();
const port = process.env.PORT || 3000;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.json());   // parse JSON body (slide 32)
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'static')));

app.get('/', (req, res) => res.redirect('/customers'));
app.use('/customers', require('./router/customers'));

// small JSON APIs for the Promise.all / allSettled / race demo (slide 19 → /combinators.html)
app.get('/api/customers', async (req, res) => {
  const [rows] = await pool.query('SELECT customerNumber, customerName FROM customers LIMIT 5');
  res.json(rows);
});
app.get('/api/products', async (req, res) => {
  const [rows] = await pool.query('SELECT productCode, productName FROM products LIMIT 5');
  res.json(rows);
});
app.get('/api/orders', async (req, res) => {
  const [rows] = await pool.query('SELECT orderNumber, status FROM orders LIMIT 5');
  res.json(rows);
});

// Express 5: rejected promises land here
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

app.listen(port, () => console.log(`http://localhost:${port}/customers`));
