import { Request, Response } from "express";
import { processReceiptImage } from "../services/ocrService";
import * as receiptService from "../services/receiptService";

export const uploadReceiptImage = async (req: Request, res: Response) => {
    try {
        const { imagePath, pattern } = req.body;

        if (!imagePath) {
            return res.status(400).json({ error: "imagePath is required" });
        }

        if (!pattern) {
            return res.status(400).json({ error: "pattern is required (e.g., 'Összesen', 'Total', 'Bankkártya')" });
        }

        const ocr = await processReceiptImage(imagePath, pattern);

        if (ocr.total === null) {
            return res.status(400).json({ error: "Could not extract total from image" });
        }

        const receipt = await receiptService.addReceipt({
            vendor: "User1",
            total: ocr.total,
            date: new Date()
        });

        return res.status(201).json({
            success: true,
            receipt,
            extractedText: ocr.text
        });
    } catch (error) {
        console.error("Receipt upload failed:", error);
        return res.status(500).json({
            error: "Receipt upload failed",
            details: String(error)
        });
    }
}
