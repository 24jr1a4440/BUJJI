export function authenticate(req, res, next) {
  // Placeholder auth middleware. Replace with real Firebase auth or JWT logic.
  const user = req.headers["x-user-id"] ? { id: req.headers["x-user-id"] } : null;
  if (!user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  req.user = user;
  next();
}
