import { Request, Response } from "express";
import * as receiptService from "../services/receiptService"
import { ZodError } from "zod";

export const getReceipts = async (req: Request, res: Response) => {
    try {
        const receipts = await receiptService.getReceipts();
        return res.json(receipts);
    } catch (error) {
        if(error instanceof ZodError) {
            return res.status(400).json({error: error.issues});
        }
        console.error("Cannot get receipts:", error);
        return res.status(500).json({error: "Cannot get receipts", details: String(error)});
    }
}

export const createReceipt = async (req: Request, res: Response) => {
    try {
        const receipt = await receiptService.addReceipt(req.body);
        console.log("Receipt successfully created");
        return res.status(201).json(receipt);
    } catch (error) {
        if(error instanceof ZodError) {
            return res.status(400).json({
                error: "Validation failed",
                details: error.issues
            });
        }
        console.log("Cannot create receipt", error);
        return res.status(500).json({error: "Cannot create receipt"});
    }
}