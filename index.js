const express = require("express");
const db = require("./db");
const { currentUser, requireAdmin } = require("./middleware");

const app = express();
app.use(express.json());
app.use(currentUser);

// make someone a site admin
app.post("/users/:id/promote", (req, res) => {
  if (!req.user) return res.status(401).json({ error: "log in first" });
  db.prepare("UPDATE users SET is_admin = 1 WHERE id = ?").run(req.params.id);
  res.json({ ok: true });
});

// remove a board and everything in it (admins only)
app.delete("/admin/boards/:id", requireAdmin, (req, res) => {
  db.prepare("DELETE FROM boards WHERE id = ?").run(req.params.id);
  res.json({ ok: true });
});

// used by the setup script to create the first admin
app.post("/setup/admin", (req, res) => {
  db.prepare("UPDATE users SET is_admin = 1 WHERE email = ?").run(req.body.email);
  res.json({ ok: true });
});

app.listen(3000);
