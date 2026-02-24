import { receipts, Receipt, ReceiptSchema } from "../models/receipt";

receipts.push({
    id: '1',
    vendor: 'Whole Foods Market',
    date: '2026-02-24',
    total: 22.64,
});

export async function getReceipts(): Promise<Receipt[]> {
    // return await prisma.receipt.findMany();
    return receipts;
}

export async function addReceipt(data: unknown): Promise<Receipt> {
    const validated = ReceiptSchema.parse(data);
    receipts.push(validated);
    return validated;
}
