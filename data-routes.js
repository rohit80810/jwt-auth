import express from "express";
import { auth } from "./auth-middleware.js";
import { getNotes, addNote } from "./data-controller.js";

const router = express.Router();

// GET - fetch notes
router.get("/", auth, getNotes);

// POST - add note
router.post("/", auth, addNote);

export default router;