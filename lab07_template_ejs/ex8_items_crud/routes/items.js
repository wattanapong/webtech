const express = require('express');
const pool = require('../db');
const router = express.Router();

// Read: list page (slide 51)
router.get('/', async (req, res) => {
  const [items] = await pool.execute(
    'SELECT * FROM items ORDER BY id DESC');
  res.render('items/index', { title: 'Items', items });
});

// Create: form + POST with validation (slide 54)
router.get('/new', (req, res) => {
  res.render('items/new', { title: 'New item' });
});

router.post('/', async (req, res) => {
  const name = req.body.name?.trim();
  const price = Number(req.body.price);
  if (!name || Number.isNaN(price) || price < 0) {
    return res.status(400).render('items/new', {
      title: 'New item', item: req.body,
      error: 'Please enter a name and a valid price',
    });
  }
  await pool.execute(
    'INSERT INTO items (name, price) VALUES (?, ?)',
    [name, price]);
  res.redirect('/items');            // PRG
});

// Update and Delete (slide 55)
router.get('/:id/edit', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT * FROM items WHERE id = ?', [req.params.id]);
  if (!rows.length) return res.status(404).send('Not found');
  res.render('items/edit', { title: 'Edit', item: rows[0] });
});

router.post('/:id/edit', async (req, res) => {
  // same validation as create (slide 55: "Add the same validation as create")
  const name = req.body.name?.trim();
  const price = Number(req.body.price);
  if (!name || Number.isNaN(price) || price < 0) {
    return res.status(400).render('items/edit', {
      title: 'Edit', item: { ...req.body, id: req.params.id },
      error: 'Please enter a name and a valid price',
    });
  }
  await pool.execute(
    'UPDATE items SET name = ?, price = ? WHERE id = ?',
    [name, price, req.params.id]);
  res.redirect('/items');
});

router.post('/:id/delete', async (req, res) => {
  await pool.execute(
    'DELETE FROM items WHERE id = ?', [req.params.id]);
  res.redirect('/items');
});

module.exports = router;
