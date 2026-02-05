import express from "express";
import { detectDomain } from "../controllers/domainController.js";

const router = express.Router();
router.post("/", detectDomain);

export default router;
