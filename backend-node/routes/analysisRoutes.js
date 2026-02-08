import express from "express";
import { saveAnalysis, getAllAnalyses, getAnalysisById, deleteAnalysis, deleteMultiple } from "../controllers/analysisController.js";

const router = express.Router();

router.post("/", saveAnalysis);
router.get("/", getAllAnalyses);
router.get("/:id", getAnalysisById);
router.delete("/:id", deleteAnalysis);
router.post("/delete-multiple", deleteMultiple);

export default router;
