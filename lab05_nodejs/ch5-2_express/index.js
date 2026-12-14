// index.js
const express = require("express");
const app = express();
const PORT = process.env.PORT ?? 3000;

app.get("/", (req, res) => {
  res.send("<h1>Hello Express 5</h1>");
});

app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello", time: new Date() });
});

app.listen(PORT, () => {
  console.log(`Server: http://localhost:${PORT}`);
});
