const express = require('express');
const path = require('node:path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // forms

app.get('/', (req, res) => res.redirect('/items'));
app.use('/items', require('./routes/items'));

// slide 58 · XSS demo: the same text with <%= %> and <%- %>
app.get('/xss', (req, res) => {
  const comment = { text: "<script>alert('XSS: this ran in your browser!')</script>" };
  res.render('xss', { title: 'XSS demo', comment, unsafe: req.query.unsafe === '1' });
});

// 404 – no route matched
app.use((req, res) => {
  res.status(404).render('404');
});

// Express 5: async errors land here
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('500');
});

app.listen(3000, () => console.log('http://localhost:3000/items'));
