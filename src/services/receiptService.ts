import prisma from "../prisma";
import { CreateReceiptSchema } from "../models/receipt";

export async function getReceipts() {
    return await prisma.receipt.findMany({
        orderBy: { createdAt: 'desc' },
    });
}

export async function addReceipt(data: unknown) {
    const validated = CreateReceiptSchema.parse(data);

    return await prisma.receipt.create({
        data: {
            vendor: validated.vendor,
            date: validated.date,
            total: String(validated.total),
        },
    });
}
