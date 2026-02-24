import { z } from 'zod';

export const ReceiptSchema = z.object({
    id: z.string(),
    vendor: z.string().min(1),
    date: z.iso.date(),
    total: z.number().positive(),
});

export type Receipt = z.infer<typeof ReceiptSchema>;

export const receipts: Receipt[] = [];