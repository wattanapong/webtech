// CH5-2 slide 8 · Route methods & response helpers   (npm run methods)
const express = require("express");
const path = require("node:path");
const app = express();

app.get("/products", (req, res) => res.send("list"));
app.post("/products", (req, res) => res.status(201).send("created"));
app.put("/products/:id", (req, res) => res.send("replaced"));
app.patch("/products/:id", (req, res) => res.send("updated"));
app.delete("/products/:id", (req, res) => res.sendStatus(204));

// several methods on one path
app.route("/cart")
  .get((req, res) => res.json([]))
  .post((req, res) => res.status(201).json({ ok: true }));

// other helpers (inside a handler)
app.get("/old", (req, res) => res.redirect("/products"));          // 302
app.get("/a", (req, res) => res.sendFile(path.join(__dirname, "public", "about.html")));
app.get("/missing", (req, res) => res.status(404).json({ error: "Not found" }));

app.listen(3000, () => console.log("http://localhost:3000 – test with requests.http or curl"));
