// CH5-2 slide 13 · Route order & Express 5 path syntax   (npm run order)
const express = require("express");
const app = express();

// first match wins – specific routes before :id
app.get("/products/new", (req, res) => res.send("new form"));
app.get("/products/:id", (req, res) => {
  res.send(`product ${req.params.id}`);
});
// if /:id came first, /products/new → id = "new"

// optional segment: /files and /files/a.pdf
app.get("/files{/:name}", (req, res) => {
  res.send(req.params.name ?? "file list");
});

// named wildcard: /assets/img/logo.png
app.get("/assets/*splat", (req, res) => {
  res.json(req.params.splat);      // ["img", "logo.png"]
});

app.listen(3000, () => console.log("http://localhost:3000/products/new"));
