import Note from "../models/Note.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

export const listNotes = asyncHandler(async (req, res) => {
  const filter = req.query.pinned === "true" ? { pinned: true } : {};
  res.json(await Note.find(filter).sort({ pinned: -1, createdAt: -1 }));
});

export function getNote(req, res) {
  res.json(req.note);
}

export const createNote = asyncHandler(async (req, res) => {
  const { title, body, pinned, category } = req.body;
  const note = await Note.create({ title, body, pinned, category, ownerId: req.user.id });
  res.status(201).json(note);
});

export const updateNote = asyncHandler(async (req, res) => {
  const { title, body, pinned, category } = req.body;
  if (title !== undefined) req.note.title = title;
  if (body !== undefined) req.note.body = body;
  if (pinned !== undefined) req.note.pinned = pinned;
  if (category !== undefined) req.note.category = category;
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
