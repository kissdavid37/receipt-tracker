import express from "express";
import { uploadReceiptImage } from "../controllers/ocrController";

const router = express.Router();

router.post("/upload", uploadReceiptImage);

export default router;
