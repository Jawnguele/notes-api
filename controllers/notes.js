import Note from "../models/Note.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

// Only these may be changed by a request. ownerId is not one of them.
const EDITABLE = ["title", "body", "pinned", "category"];

const pickEditable = (body) =>
  Object.fromEntries(
    EDITABLE.filter((key) => body[key] !== undefined).map((key) => [key, body[key]]),
  );

export const listNotes = asyncHandler(async (req, res) => {
  const filter = req.query.pinned === "true" ? { pinned: true } : {};
  res.json(await Note.find(filter).sort({ pinned: -1, createdAt: -1 }));
});

export function getNote(req, res) {
  res.json(req.note);
}

export const createNote = asyncHandler(async (req, res) => {
  const note = await Note.create({ ...pickEditable(req.body), ownerId: req.user.id });
  res.status(201).json(note);
});

export const updateNote = asyncHandler(async (req, res) => {
  req.note.set(pickEditable(req.body));
  res.json(await req.note.save());
});

export const togglePin = asyncHandler(async (req, res) => {
  req.note.pinned = !req.note.pinned;
  res.json(await req.note.save());
});

export const deleteNote = asyncHandler(async (req, res) => {
  await req.note.deleteOne();
  res.status(204).end();
});
