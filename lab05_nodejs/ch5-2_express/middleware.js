// CH5-2 slide 16 · Built-in middleware   (npm run middleware)
const express = require("express");
const path = require("node:path");
const app = express();

app.use(express.json());                          // JSON body
app.use(express.urlencoded({ extended: true }));  // HTML forms
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/register", (req, res) => {
  const { email, password } = req.body;
  if (!email || !password || password.length < 8) {
    return res.status(400).json({ error: "Invalid input" });
  }
  res.status(201).json({ email });   // never echo the password
});

app.listen(3000, () => console.log("http://localhost:3000 – POST /api/register"));
