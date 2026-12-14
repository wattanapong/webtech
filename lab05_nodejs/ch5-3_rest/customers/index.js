const express = require("express");
const pool = require("./db");
const app = express();

app.get("/customers", async (req, res) => {
  const [rows] = await pool.query("SELECT * FROM customers LIMIT 20");
  res.json(rows);
});

app.get("/customers/:id", async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT * FROM customers WHERE customerNumber = ?",
    [req.params.id]
  );
  if (rows.length === 0) return res.status(404).json({ error: "Not found" });
  res.json(rows[0]);
});

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}/customers`));
