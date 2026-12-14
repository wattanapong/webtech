const express = require('express');
const path = require('node:path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false })); // forms

app.get('/', (req, res) => {
  res.render('index', { title: 'Home', note: '<b>Hi</b>',
    user: { name: 'John', isAdmin: true } });
});

// slide 22 · loops and conditionals
app.get(['/products', '/items'], (req, res) => {
  const products = [
    { name: 'Notebook', price: 35 },
    { name: 'Pen', price: 12.5 },
  ];
  res.render('products', {
    title: 'Products', products,
  });
});

// slide 24 · partials with include()
app.get('/about', (req, res) => {
  res.render('about');
});

app.listen(3000, () => console.log('http://localhost:3000'));
