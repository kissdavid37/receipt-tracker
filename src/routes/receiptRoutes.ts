import express from "express";
import { getReceipts, createReceipt } from "../controllers/receiptController";

const router = express.Router();

router.get("/receipts", getReceipts);
router.post("/receipts", createReceipt);

export default router;