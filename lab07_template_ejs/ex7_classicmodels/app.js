// CH7 slide 35 · Sub-routers with express.Router()   (npm run dev)
const express = require('express');
const path = require('node:path');

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.orderLink = (n) => `/orders/details/${n}`;   // used by views/order.ejs

const customers = require('./routes/customers');
const orders = require('./routes/orders');

app.use('/customers', customers);
app.use('/orders', orders);

// keeps app.js short:
// one router file per resource

app.get('/', (req, res) => res.redirect('/customers'));

app.use((err, req, res, next) => {        // Express 5: async errors land here
  console.error(err);
  res.status(500).send('Database error – check .env and that classicmodels is imported');
});

app.listen(3000, () => console.log('http://localhost:3000/customers'));
