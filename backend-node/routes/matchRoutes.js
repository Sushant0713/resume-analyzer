import express from "express";
import multer from "multer";
import { matchResume } from "../controllers/matchController.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Handle file upload with additional text fields
router.post("/", upload.fields([{ name: "resume", maxCount: 1 }]), matchResume);

export default router;
