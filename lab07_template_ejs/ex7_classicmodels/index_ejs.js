// CH7 slide 44 · Routes with async/await – one file, no routers   (npm run dev:index_ejs)
const express = require('express');
const path = require('node:path');
const pool = require('./db');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.orderLink = (n) => `/orderdetails/${n}`;     // used by views/order.ejs

app.get('/order/:customerNumber', async (req, res) => {
  const [orders] = await pool.execute(
    'SELECT * FROM orders WHERE customerNumber = ?',
    [req.params.customerNumber]);
  res.render('order', { orders });
});

app.get('/orderdetails/:orderNumber', async (req, res) => {
  const [orderdetails] = await pool.execute(
    `SELECT * FROM orderdetails od
     JOIN products p ON od.productCode = p.productCode
     WHERE od.orderNumber = ?`, [req.params.orderNumber]);
  res.render('orderdetails', { orderdetails });
});

app.listen(3000, () => console.log('http://localhost:3000/order/103'));
