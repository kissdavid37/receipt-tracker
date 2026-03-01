import { PrismaClient } from "../generated";
import { CreateReceiptSchema } from "../models/receipt";

const prisma = new PrismaClient();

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
