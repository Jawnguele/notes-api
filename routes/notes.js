import { Router } from "express";
import { listNotes, getNote, createNote, updateNote, deleteNote } from "../controllers/notes.js";
import { validateNote } from "../middleware/validateNote.js";
import { findNote } from "../middleware/findNote.js";

const router = Router();

router.get("/", listNotes);
router.post("/", validateNote, createNote);
router.get("/:id", findNote, getNote);
router.patch("/:id", findNote, updateNote);
router.delete("/:id", findNote, deleteNote);

export default router;
