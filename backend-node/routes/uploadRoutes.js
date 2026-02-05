import express from "express";
import uploadPDF from "../middleware/uploadMiddleware.js";
import { uploadResume } from "../controllers/uploadController.js";

const router = express.Router();

router.post("/", uploadPDF.single("resume"), uploadResume);

export default router;
