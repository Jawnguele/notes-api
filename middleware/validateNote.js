// Stops a bad note before the controller ever sees it.
export function validateNote(req, res, next) {
  const { title } = req.body;
  if (typeof title !== "string" || title.trim().length < 3) {
    return res.status(400).json({ error: "Title must be at least 3 characters" });
  }
  next();
}
