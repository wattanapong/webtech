const express = require('express');
const pool = require('../libs/mysql');
const router = express.Router();

router.get('/', (req, res) => {
  res.render('customerlist', { title: 'Customers' });
});

// slide 40 · JSON route
// libs/mysql.js now exports a mysql2/promise pool
router.get('/json', async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(50, Number(req.query.limit) || 10);
  const offset = (page - 1) * limit;   // page 1 → 0

  const [rows] = await pool.query(
    `SELECT customerNumber, customerName, phone, city,
            country, creditLimit
       FROM customers ORDER BY customerNumber
      LIMIT ? OFFSET ?`, [limit, offset]);
  const [[{ total }]] = await pool.query(
    'SELECT COUNT(*) AS total FROM customers');

  res.json({ page, limit, total, rows });
});

// slide 49 · live search
// declare BEFORE '/:customerNumber'
router.get('/search', async (req, res) => {
  const q = `%${req.query.q ?? ''}%`;
  const [rows] = await pool.execute(
    `SELECT customerNumber, customerName,
            phone, city
       FROM customers
      WHERE customerName LIKE ?
      ORDER BY customerName LIMIT 20`, [q]);
  res.json(rows);
});

// slide 32 · fetch POST – send JSON
router.post('/api', async (req, res) => {
  const { customerName, city } = req.body;
  if (!customerName || !city) {
    return res.status(400).json({ error: 'customerName and city are required' });
  }
  // classicmodels: customerNumber is not AUTO_INCREMENT and contact, phone,
  // address and country are NOT NULL, so this example fills them in
  const [[{ next }]] = await pool.query(
    'SELECT MAX(customerNumber) + 1 AS next FROM customers');
  const [r] = await pool.execute(
    `INSERT INTO customers (customerNumber, customerName, city,
       contactLastName, contactFirstName, phone, addressLine1, country)
     VALUES (?, ?, ?, '-', '-', '-', '-', 'Thailand')`,
    [next, customerName, city]);
  res.status(201).json({ id: next, inserted: r.affectedRows });
});

router.get('/:customerNumber', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT * FROM customers WHERE customerNumber = ?', [req.params.customerNumber]);
  if (!rows.length) return res.status(404).json({ error: 'Customer not found' });
  res.json(rows[0]);
});

module.exports = router;
