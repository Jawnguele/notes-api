import { db } from "../data/db.js";

// Looks the note up once, so GET one, PATCH and DELETE do not repeat it.
export function findNote(req, res, next) {
  const note = db.notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "Note not found" });
  req.note = note;
  next();
}
