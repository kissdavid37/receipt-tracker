import { z } from 'zod';

export const ReceiptSchema = z.object({
    id: z.string(),
    vendor: z.string().min(1, "Vendor name is required"),
    date: z.coerce.date(),
    total: z.coerce.number().positive("Total must be positive"),
    createdAt: z.date(),
    updatedAt: z.date(),
});

// Schema for creating receipts (without id, createdAt, updatedAt - auto-generated)
export const CreateReceiptSchema = z.object({
    vendor: z.string().min(1, "Vendor name is required"),
    date: z.coerce.date().refine(date => !isNaN(date.getTime()), "Invalid date"),
    total: z.coerce.number().positive("Total must be positive").finite("Total must be a valid number"),
});

export type Receipt = z.infer<typeof ReceiptSchema>;
export type CreateReceiptInput = z.infer<typeof CreateReceiptSchema>;