import Note from "../models/Note.js";
import { asyncHandler } from "./asyncHandler.js";

export const findNote = asyncHandler(async (req, res, next) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ error: "Note not found" });
  req.note = note;
  next();
});
