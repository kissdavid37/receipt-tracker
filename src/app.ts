import express from 'express'
import dotenv from 'dotenv';
import receiptRoutes from './routes/receiptRoutes'
import ocrRoutes from './routes/ocrRoutes'

dotenv.config();

const app = express();
app.use(express.json());


app.get("/initial", (req,res) => {
    res.send("Initial route!");
});
app.use('/api/receipt', receiptRoutes);
app.use('/api/ocr', ocrRoutes);

export default app;

