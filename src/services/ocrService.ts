import Tesseract from "tesseract.js";
import sharp from "sharp";
import fs from "fs";
import path from "path";

let worker: Tesseract.Worker | null = null;

async function initWorker(): Promise<Tesseract.Worker> {
    if (!worker) {
        worker = await Tesseract.createWorker('hun');
        await worker.load();
    }
    return worker;
}

async function preprocessImage(imagePath: string): Promise<string> {
    const tempPath = path.join(path.dirname(imagePath), `processed_${Date.now()}.png`);

    try {
        await sharp(imagePath)
            .grayscale()
            .modulate({ brightness: 1.3, lightness: 0.1 })
            .normalize()
            .threshold(95)
            .resize(2400, 2400, { fit: 'inside', withoutEnlargement: true })
            .toFile(tempPath);

        return tempPath;
    } catch (error) {
        console.error("Image preprocessing failed, using original:", error);
        return imagePath;
    }
}

function cleanupTemp(tempPath: string, originalPath: string): void {
    try {
        if (tempPath !== originalPath && fs.existsSync(tempPath)) {
            fs.unlinkSync(tempPath);
        }
    } catch (error) {
        console.error("Cleanup failed:", error);
    }
}

export async function extractTextFromImage(imagePath: string): Promise<string> {
    const w = await initWorker();
    const result = await w.recognize(imagePath);
    console.log(result.data.text);
    return result.data.text;
}

function parseTotal(text: string, keyword: string): number | null {
    // Uses [\s\S] instead of . to match across newlines
    const pattern = new RegExp(`${keyword}[\\s\\S]*?(\\d+[\\s\\d]*\\d+)`, 'i');
    const match = text.match(pattern);

    if (match) {
        const amount = parseFloat(match[1].replace(/\s/g, ''));
        if (!isNaN(amount)) {
            return amount;
        }
    }

    return null;
}

export async function processReceiptImage(imagePath: string, pattern: string): Promise<{total: number | null, text: string}> {
    const w = await initWorker();
    const processedPath = await preprocessImage(imagePath);

    try {
        const result = await w.recognize(processedPath, {
            rotateAuto: true
        });

        const text = result.data.text;
        const total = parseTotal(text, pattern);

        return {
            total,
            text
        };
    } finally {
        cleanupTemp(processedPath, imagePath);
    }
}