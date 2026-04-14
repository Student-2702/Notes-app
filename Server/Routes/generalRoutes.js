import express from "express";
const router = express.Router();
import { createNotes, updateNotes, deleteNotes, getNotes } from "../Controllers/noteController.js";

router.post("/notes", createNotes);
router.put("/notes/:id", updateNotes);
router.delete("/notes/:id", deleteNotes);
router.get("/notes", getNotes);

export default router;