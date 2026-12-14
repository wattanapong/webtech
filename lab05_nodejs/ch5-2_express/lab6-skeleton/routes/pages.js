// HTML pages (EJS in Week 9)
const express = require("express");
const path = require("node:path");
const router = express.Router();

const page = (name) => path.join(__dirname, "..", "public", name);

router.get("/", (req, res) => res.sendFile(page("index.html")));
router.get("/about", (req, res) => res.sendFile(page("about.html")));

module.exports = router;
