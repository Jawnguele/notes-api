// Runs after requireAuth and findNote. 401 is "who are you?", 403 is "not yours".
export function checkOwner(req, res, next) {
  if (String(req.note.ownerId) !== req.user.id) {
    return res.status(403).json({ error: "This note belongs to someone else" });
  }
  next();
}
