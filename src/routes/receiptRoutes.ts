import express from "express";
import { getReceipts } from "../controllers/receiptController";

const router = express.Router();

router.get("/receipts", getReceipts);

export default router;