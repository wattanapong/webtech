const express = require('express');
const pool = require('../db');
const router = express.Router();

// GET /customers  (list, so you can click through to the slide routes)
router.get('/', async (req, res) => {
  const [customers] = await pool.execute(
    'SELECT customerNumber, customerName, city, country FROM customers ORDER BY customerNumber LIMIT 30');
  res.render('customers', { title: 'Customers', customers });
});

// GET /customers/:customerNumber
router.get('/:customerNumber', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT * FROM customers WHERE customerNumber = ?',
    [req.params.customerNumber]);
  res.render('customer', { customer: rows[0] });
});

module.exports = router;
