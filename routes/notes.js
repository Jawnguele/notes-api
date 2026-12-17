import { Router } from "express";
import { listNotes, getNote, createNote, updateNote, deleteNote } from "../controllers/notes.js";
import { validateNote } from "../middleware/validateNote.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { findNote } from "../middleware/findNote.js";

const router = Router();

router.get("/", listNotes);
router.post("/", requireAuth, validateNote, createNote);
router.get("/:id", findNote, getNote);
router.patch("/:id", requireAuth, findNote, updateNote);
router.delete("/:id", requireAuth, findNote, deleteNote);

export default router;
