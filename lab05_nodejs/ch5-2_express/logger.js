// CH5-2 slide 17 · Custom middleware: request logger   (npm run logger)
const express = require("express");
const app = express();
app.use(express.json());

function logger(req, res, next) {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(req.method, req.originalUrl,
                res.statusCode, `${ms}ms`);
  });
  next();                 // pass control on!
}
app.use(logger);          // runs for every request

function onlyJson(req, res, next) {
  if (req.is("application/json")) return next();
  res.status(415).json({ error: "Send JSON" });
}
app.post("/api/items", onlyJson, (req, res) => {
  res.status(201).json(req.body);
});

app.get("/", (req, res) => res.send("<h1>Watch the terminal: every request is logged</h1>"));

app.listen(3000, () => console.log("http://localhost:3000"));
