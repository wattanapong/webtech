// CH5-2 slides 23–24 · 404 page, error handler, async errors   (npm run errors)
const express = require("express");
const path = require("node:path");
const fs = require("node:fs/promises");
const app = express();

app.use(express.static(path.join(__dirname, "public")));

// slide 24 · Async errors in Express 5
app.get("/api/report", async (req, res) => {
  const text = await fs.readFile("data/report.json", "utf8");
  res.json(JSON.parse(text));
  // if readFile rejects, Express 5 calls the error
  // handler for you – no try/catch needed
});

app.get("/api/items/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    const err = new Error("id must be a number");
    err.status = 400; err.expose = true;
    throw err;
  }
  res.json({ id });
});

// slide 23 · index.js (after all routes)
// ❌ Express 5: app.get("*") throws an error
// ✅ catch-all = last app.use() (or "/*splat")
app.use((req, res) => {
  const file = path.join(__dirname, "public", "404.html");
  res.status(404).sendFile(file);
});

// error handler: 4 arguments, registered LAST
app.use((err, req, res, next) => {
  console.error(err);
  const msg = err.expose ? err.message : "Server error";
  res.status(err.status ?? 500).json({ error: msg });
});

app.listen(3000, () => console.log("http://localhost:3000/api/items/abc  ·  /nope"));
