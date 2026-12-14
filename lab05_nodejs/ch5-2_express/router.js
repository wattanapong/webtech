// CH5-2 slide 21 · Router modules (the slide calls this file index.js)   (npm run router)
const express = require("express");
const products = require("./routes/products");
const pages = require("./routes/pages");

const app = express();
app.use(express.json());

app.use("/api/products", products);
app.use("/", pages);

app.listen(3000);
// GET /api/products/5 → { "id": 5 }
console.log("http://localhost:3000/api/products/5");
