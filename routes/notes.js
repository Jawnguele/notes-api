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
import { checkId } from "../middleware/checkId.js";
import { findNote } from "../middleware/findNote.js";
import { checkOwner } from "../middleware/checkOwner.js";

const router = Router();

router.get("/", listNotes);
router.post("/", requireAuth, validateNote, createNote);
router.get("/:id", checkId, findNote, getNote);
router.patch("/:id", requireAuth, checkId, findNote, checkOwner, updateNote);
router.patch("/:id/pin", requireAuth, checkId, findNote, checkOwner, togglePin);
router.delete("/:id", requireAuth, checkId, findNote, checkOwner, deleteNote);

export default router;
