// JSON API (/api/products comes in Week 7)
const express = require("express");
const router = express.Router();

router.get("/health", (req, res) => {
  res.json({ ok: true });
});

module.exports = router;
