// index.js
const express = require("express");
const path = require("node:path");
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));   // products.html (slides 58–60)
app.use("/api/products", require("./routes/products"));
app.use((err, req, res, next) => {        // after all routes
  console.error(err);
  res.status(500).json({ error: "Server error" });
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}/products.html`));
