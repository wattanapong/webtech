// CH5-2 slide 19 · Static files from public/   (npm run static)
const express = require("express");
const path = require("node:path");
const app = express();

// index.js
const pub = path.join(__dirname, "public");
app.use(express.static(pub, { extensions: ["html"] }));

app.listen(3000, () => console.log("http://localhost:3000  ·  /about  ·  /css/style.css  ·  /img/logo.png"));
