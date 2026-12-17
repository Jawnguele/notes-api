import express from "express";
import cors from "cors";
import { logger } from "./middleware/logger.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(logger);

let notes = [
  { id: 1, title: "Buy groceries", body: "Rice, tomatoes and onions", pinned: true },
  { id: 2, title: "Class notes", body: "A route is a method plus a path", pinned: false },
  { id: 3, title: "Call the bank", body: "Ask about the account form", pinned: false },
];
let nextId = 4;

app.get("/notes", (req, res) => {
  if (req.query.pinned === "true") {
    return res.json(notes.filter((note) => note.pinned));
  }
  res.json(notes);
});

app.get("/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "Note not found" });
  res.json(note);
});

app.post("/notes", (req, res) => {
  const { title, body = "", pinned = false } = req.body;
  if (typeof title !== "string" || title.trim().length < 3) {
    return res.status(400).json({ error: "Title must be at least 3 characters" });
  }
  const note = { id: nextId++, title: title.trim(), body, pinned: Boolean(pinned) };
  notes.push(note);
  res.status(201).json(note);
});

app.patch("/notes/:id", (req, res) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) return res.status(404).json({ error: "Note not found" });
  const { title, body, pinned } = req.body;
  if (title !== undefined) note.title = title;
  if (body !== undefined) note.body = body;
  if (pinned !== undefined) note.pinned = Boolean(pinned);
  res.json(note);
});

app.delete("/notes/:id", (req, res) => {
  const id = Number(req.params.id);
  if (!notes.some((n) => n.id === id)) {
    return res.status(404).json({ error: "Note not found" });
  }
  notes = notes.filter((n) => n.id !== id);
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Notes API on http://localhost:${PORT}`));
