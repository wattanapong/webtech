// CH8 slide 53 · Cookies in Express   (npm run dev → http://localhost:3000)
const express = require('express');
const app = express();

// reading needs cookie-parser:  $ npm i cookie-parser
const cookieParser = require('cookie-parser');
app.use(cookieParser());
app.get('/', (req, res) => res.send(req.cookies.theme ?? '(no theme cookie) – open /set'));

app.get('/set', (req, res) => {
  // Set-Cookie: theme=dark; Max-Age=2592000; Path=/; SameSite=Lax
  res.cookie('theme', 'dark', {
    maxAge: 30 * 24 * 60 * 60 * 1000,   // ms in Express (30 days)
    sameSite: 'lax',
    httpOnly: false,    // UI preference – JS may read it
  });
  res.send('cookie set – F12 → Application → Cookies, then open /');
});

app.get('/clear', (req, res) => {
  res.clearCookie('theme');           // delete
  res.send('cookie deleted');
});

app.listen(3000, () => console.log('http://localhost:3000/set'));
