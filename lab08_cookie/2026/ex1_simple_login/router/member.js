// ⚠ Demo only: password compared in plain text – fixed in Ex2 (slide 10, 14)
const express = require('express');
const pool = require('../lib/mysqlpool');
const router = express.Router();

router.get('/login', (req, res) => {
  res.render('member/login', { msg: req.query.msg });
});

router.post('/verify', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.execute(
    'SELECT * FROM user WHERE username = ? AND password = ?',
    [username, password]);
  if (rows.length === 0) {
    return res.render('member/login', { username, msg: 'Wrong Username or Password' });
  }
  res.render('member/member', { username });
});

// ⚠ No session: anyone can open /member/member (slide 14, problem 2)
router.get('/member', (req, res) => {
  res.render('member/member', { username: 'guest' });
});

router.get('/logout', (req, res) => {
  res.redirect('/member/login');
});

module.exports = router;
