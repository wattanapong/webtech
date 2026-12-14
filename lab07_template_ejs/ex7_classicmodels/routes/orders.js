const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /orders/:customerNumber – orders of one customer
router.get('/:customerNumber', async (req, res) => {
  const [orders] = await pool.execute(
    'SELECT * FROM orders WHERE customerNumber = ?',
    [req.params.customerNumber]);
  res.render('order', { orders });
});

// GET /orders/details/:orderNumber – the products in one order
router.get('/details/:orderNumber', async (req, res) => {
  const [orderdetails] = await pool.execute(
    `SELECT * FROM orderdetails od
     JOIN products p ON od.productCode = p.productCode
     WHERE od.orderNumber = ?`, [req.params.orderNumber]);
  res.render('orderdetails', { orderdetails });
});

module.exports = router;
