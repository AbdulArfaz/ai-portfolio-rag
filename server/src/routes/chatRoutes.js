import express from "express";
import { chatWithPortfolio } from "../controllers/chatController.js";

const router = express.Router();

router.post("/", chatWithPortfolio);

export default router;
