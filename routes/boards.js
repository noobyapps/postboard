const express = require("express");
const db = require("../db");
const { requireAdmin } = require("../middleware");

const router = express.Router();

// let a logged in member make someone a moderator of a board
router.post("/:id/moderators", (req, res) => {
  if (!req.user) return res.status(401).end();
  db.prepare("UPDATE members SET is_admin = 1 WHERE board_id = ? AND user_id = ?").run(
    req.params.id,
    req.body.userId,
  );
  res.json({ ok: true });
});

// rename a board (site admins only)
router.patch("/:id", requireAdmin, (req, res) => {
  db.prepare("UPDATE boards SET name = ? WHERE id = ?").run(req.body.name, req.params.id);
  res.json({ ok: true });
});

module.exports = router;
