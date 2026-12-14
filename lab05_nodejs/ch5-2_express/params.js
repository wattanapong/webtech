// CH5-2 slide 11 · Path parameters & query strings   (npm run params)
const express = require("express");
const app = express();

// GET /students/65020001
app.get("/students/:id", (req, res) => {
  res.json({ id: req.params.id });   // "65020001"
});

// GET /address/Phayao/Mueang
app.get("/address/:province/:district", (req, res) => {
  const { province, district } = req.params;
  res.send(`${district}, ${province}`);
});

// GET /products?q=pen&sort=price&page=2
app.get("/products", (req, res) => {
  const { q = "", sort = "name", page = "1" } = req.query;
  res.json({ q, sort, page: Number(page) });
});

app.listen(3000, () => console.log("http://localhost:3000/students/65020001"));
