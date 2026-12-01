import express from "express";
import { ingestPortfolio } from "../controllers/ingestionController.js";

const router = express.Router();

router.post("/ingest", ingestPortfolio);

export default router;
