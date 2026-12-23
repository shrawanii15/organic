function requireAuth(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: "Please log in to continue." });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({ error: "Authentication required." });
  }
  if (req.session.user.role !== "admin") {
    return res.status(403).json({ error: "Administrator access required." });
  }
  next();
}

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    contact: user.contact || "",
    address: user.address || "",
    role: user.role,
    created_at: user.created_at
  };
}

module.exports = { requireAuth, requireAdmin, sanitizeUser };
