import { Router } from "express";
import {
  listNotes,
  getNote,
  createNote,
  updateNote,
  togglePin,
  deleteNote,
} from "../controllers/notes.js";
import { validateNote } from "../middleware/validateNote.js";
import { requireAuth } from "../middleware/requireAuth.js";
import { findNote } from "../middleware/findNote.js";
import { checkOwner } from "../middleware/checkOwner.js";

const router = Router();

router.get("/", listNotes);
router.post("/", requireAuth, validateNote, createNote);
router.get("/:id", findNote, getNote);
router.patch("/:id", requireAuth, findNote, checkOwner, updateNote);
router.patch("/:id/pin", requireAuth, findNote, checkOwner, togglePin);
router.delete("/:id", requireAuth, findNote, checkOwner, deleteNote);

export default router;
