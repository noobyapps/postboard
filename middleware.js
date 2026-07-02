const jwt = require("jsonwebtoken");

// figure out who is calling from their token
function currentUser(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    req.user = null;
  }
  next();
}

// only let site admins through
function requireAdmin(req, res, next) {
  if (!req.user || !req.user.is_admin) return res.status(403).json({ error: "admins only" });
  next();
}

module.exports = { currentUser, requireAdmin };
