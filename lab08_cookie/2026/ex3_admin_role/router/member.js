const express = require('express');
const bcrypt = require('bcrypt');
const pool = require('../lib/mysqlpool');
const { requireLogin, requireRole } = require('../lib/auth');

const admin = requireRole('admin');
const router = express.Router();

router.get('/login', (req, res) => {
  if (req.session.user) return res.redirect('/member/member');
  res.render('member/login', { msg: req.query.msg });
});

// Your Assignment 1: logged-in users are sent to /member/member
router.get('/register', (req, res) => {
  if (req.session.user) return res.redirect('/member/member');
  res.render('member/register');
});

// slide 37 (register) + slide 86 (consent)
router.post('/register', async (req, res) => {
  const { username, password, confirmPassword } = req.body;
  if (password.length < 8 || password !== confirmPassword) {
    return res.status(400).render('member/register',
      { msg: 'Passwords must match and have 8+ characters' });
  }
  if (req.body.consent !== 'yes') {
    return res.status(400).render(
      'member/register',
      { msg: 'Please accept the notice' });
  }
  const hash = await bcrypt.hash(password, 12);
  try {
    await pool.execute(
      `INSERT INTO user
         (username, password, consent_at)
       VALUES (?, ?, NOW())`,
      [username, hash]);
  } catch (err) {
    if (err.code !== 'ER_DUP_ENTRY') throw err;
    return res.status(409).render('member/register',
      { msg: 'Username already taken' });
  }
  res.redirect('/member/login?msg=Register%20Success');
});

// slide 39 · login
router.post('/verify', async (req, res, next) => {
  const { username, password } = req.body;
  const [rows] = await pool.execute(
    `SELECT u.id, u.password, u.active, p.value AS role
       FROM user u JOIN privilege p ON p.id = u.privilege_id
      WHERE u.username = ?`, [username]);
  const user = rows[0];
  const ok = user && user.active &&
             await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).render('member/login',
    { username, msg: 'Wrong Username or Password' });

  req.session.regenerate((err) => {   // new session id
    if (err) return next(err);
    req.session.user = { id: user.id, username, role: user.role };
    res.redirect('/member/member');
  });
});

// slide 61 · protected page
router.get('/member', requireLogin, (req, res) => {
  res.render('member/member');  // uses res.locals.user
});

// slide 61 · admin page (Your Assignment 2 + 3)
router.get('/admin', admin, async (req, res) => {
  const [members] = await pool.execute(
    'SELECT id, username, privilege_id, active FROM user');
  res.render('member/admin', { members });
});

router.post('/admin/:id/toggle', admin, async (req, res) => {
  await pool.execute(
    'UPDATE user SET active = NOT active WHERE id = ?',
    [req.params.id]);
  res.redirect('/member/admin');
});

// slide 62 · logout = destroy session
router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/member/login');
  });
});

module.exports = router;
