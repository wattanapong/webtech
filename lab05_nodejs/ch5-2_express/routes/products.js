const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([{ id: 1, name: "Pen" }]);
});

router.get("/:id", (req, res) => {
  res.json({ id: Number(req.params.id) });
});

module.exports = router;
