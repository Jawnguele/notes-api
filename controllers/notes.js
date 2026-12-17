import { db } from "../data/db.js";

export function listNotes(req, res) {
  const onlyPinned = req.query.pinned === "true";
  res.json(onlyPinned ? db.notes.filter((note) => note.pinned) : db.notes);
}

export function getNote(req, res) {
  res.json(req.note);
}

export function createNote(req, res) {
  const { title, body = "", pinned = false, category = "personal" } = req.body;
  const note = {
    id: db.nextNoteId++,
    title: title.trim(),
    body,
    pinned: Boolean(pinned),
    category,
    ownerId: req.user.id,
  };
  db.notes.push(note);
  res.status(201).json(note);
}

export function updateNote(req, res) {
  const { title, body, pinned, category } = req.body;
  if (title !== undefined) req.note.title = title;
  if (body !== undefined) req.note.body = body;
  if (pinned !== undefined) req.note.pinned = Boolean(pinned);
  if (category !== undefined) req.note.category = category;
  res.json(req.note);
}

export function deleteNote(req, res) {
  db.notes = db.notes.filter((note) => note !== req.note);
  res.status(204).end();
}
