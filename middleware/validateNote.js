import { MIN_TITLE_LENGTH, TITLE_ERROR } from "../models/Note.js";

// Stops a bad note before the controller ever sees it.
export function validateNote(req, res, next) {
  const { title } = req.body;
  if (typeof title !== "string" || title.trim().length < MIN_TITLE_LENGTH) {
    return res.status(400).json({ error: TITLE_ERROR });
  }
  next();
}
